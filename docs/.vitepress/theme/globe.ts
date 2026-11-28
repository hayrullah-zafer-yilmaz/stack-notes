import type { BufferGeometry, Color } from 'three'

type Three = typeof import('./three')

interface GlobeOptions {
  radius: number
  samples: number
  arcs: number
}

const dotVertex = `
  uniform float uSize;
  uniform float uPixelRatio;
  uniform float uInside;
  uniform vec3 uProbe;
  uniform float uProbeStrength;
  attribute float aScale;
  attribute float aAlpha;
  varying float vAlpha;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vec3 n = normalize(normalMatrix * normalize(position));
    float facing = mix(0.12, 1.0, smoothstep(-0.15, 0.75, n.z));
    float depth = clamp(1.4 - length(mv.xyz) / 14.0, 0.35, 1.0);
    float lit = smoothstep(0.82, 0.992, dot(normalize(position), uProbe)) * uProbeStrength;
    vAlpha = min(1.0, aAlpha * mix(facing, depth, uInside) + lit * facing * 1.2);
    float grow = 1.0 + lit * 1.15;
    gl_PointSize = min(uSize * aScale * uPixelRatio * (10.0 / -mv.z) * mix(1.0, 0.42, uInside) * grow, 7.0 * uPixelRatio * aScale * grow);
    gl_Position = projectionMatrix * mv;
  }
`

const dotFragment = `
  uniform vec3 uColor;
  uniform float uOpacity;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    gl_FragColor = vec4(uColor, smoothstep(0.5, 0.18, d) * vAlpha * uOpacity);
    #include <colorspace_fragment>
  }
`

const haloVertex = `
  varying vec3 vNormal;
  varying vec3 vView;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vView = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }
`

const haloFragment = `
  uniform vec3 uColor;
  uniform float uOpacity;
  uniform float uBoost;
  varying vec3 vNormal;
  varying vec3 vView;
  void main() {
    float rim = 1.0 - max(dot(vNormal, vView), 0.0);
    gl_FragColor = vec4(uColor, pow(rim, 4.5) * uOpacity * (1.0 + uBoost));
    #include <colorspace_fragment>
  }
`

const arcVertex = `
  attribute float aProgress;
  attribute float aPhase;
  varying float vProgress;
  varying float vPhase;
  void main() {
    vProgress = aProgress;
    vPhase = aPhase;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const arcFragment = `
  uniform vec3 uColor;
  uniform float uTime;
  uniform float uBase;
  uniform float uOpacity;
  varying float vProgress;
  varying float vPhase;
  void main() {
    float head = fract(uTime * 0.16 + vPhase) * 1.4 - 0.2;
    float d = head - vProgress;
    float trail = d >= 0.0 && d < 0.28 ? 1.0 - d / 0.28 : 0.0;
    gl_FragColor = vec4(uColor, (uBase + trail * trail) * uOpacity);
    #include <colorspace_fragment>
  }
`

function field(x: number, y: number, z: number) {
  return (
    Math.sin(x * 3.3 + 0.4) * Math.cos(y * 3.9 - 1.1) +
    Math.sin(z * 2.7 + x * 2.1) * 0.8 +
    Math.cos(y * 6.1 + z * 3.3) * 0.45 +
    Math.sin(x * 7.3 - z * 5.1) * 0.3
  )
}

export function createGlobe(THREE: Three, pixelRatio: number, options: GlobeOptions) {
  const { radius, samples, arcs } = options
  const root = new THREE.Group()
  const globe = new THREE.Group()
  root.add(globe)

  const golden = Math.PI * (3 - Math.sqrt(5))
  const positions: number[] = []
  const scales: number[] = []
  const alphas: number[] = []
  for (let i = 0; i < samples; i++) {
    const y = 1 - (i / (samples - 1)) * 2
    const ring = Math.sqrt(1 - y * y)
    const x = Math.cos(golden * i) * ring
    const z = Math.sin(golden * i) * ring
    const land = field(x, y, z) > 0.35
    positions.push(x * radius, y * radius, z * radius)
    scales.push(land ? 1 : 0.8)
    alphas.push(land ? 1 : 0.4)
  }

  const landGeometry = new THREE.BufferGeometry()
  landGeometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
  landGeometry.setAttribute('aScale', new THREE.Float32BufferAttribute(scales, 1))
  landGeometry.setAttribute('aAlpha', new THREE.Float32BufferAttribute(alphas, 1))

  const dotMaterial = (size: number) =>
    new THREE.ShaderMaterial({
      vertexShader: dotVertex,
      fragmentShader: dotFragment,
      uniforms: {
        uColor: { value: new THREE.Color() },
        uOpacity: { value: 1 },
        uSize: { value: size },
        uPixelRatio: { value: pixelRatio },
        uInside: { value: 0 },
        uProbe: { value: new THREE.Vector3(0, 0, 1) },
        uProbeStrength: { value: 0 }
      },
      transparent: true,
      depthWrite: false
    })

  const landMaterial = dotMaterial(2.1)
  globe.add(new THREE.Points(landGeometry, landMaterial))

  const coreGeometry = new THREE.SphereGeometry(radius * 0.985, 64, 48)
  const coreMaterial = new THREE.MeshBasicMaterial({ transparent: true })
  const core = new THREE.Mesh(coreGeometry, coreMaterial)
  core.renderOrder = -1
  globe.add(core)

  const haloGeometry = new THREE.SphereGeometry(radius * 1.06, 64, 48)
  const haloMaterial = new THREE.ShaderMaterial({
    vertexShader: haloVertex,
    fragmentShader: haloFragment,
    uniforms: { uColor: { value: new THREE.Color() }, uOpacity: { value: 1 }, uBoost: { value: 0 } },
    transparent: true,
    depthWrite: false
  })
  const halo = new THREE.Mesh(haloGeometry, haloMaterial)
  halo.renderOrder = 2
  root.add(halo)

  const randomOnSphere = () => {
    const u = Math.random() * 2 - 1
    const angle = Math.random() * Math.PI * 2
    const ring = Math.sqrt(1 - u * u)
    return new THREE.Vector3(Math.cos(angle) * ring, u, Math.sin(angle) * ring).multiplyScalar(radius)
  }

  const arcMaterial = new THREE.ShaderMaterial({
    vertexShader: arcVertex,
    fragmentShader: arcFragment,
    uniforms: {
      uColor: { value: new THREE.Color() },
      uTime: { value: 0 },
      uBase: { value: 0.12 },
      uOpacity: { value: 1 }
    },
    transparent: true,
    depthWrite: false
  })

  const arcGeometries: BufferGeometry[] = []
  const endpoints: number[] = []
  for (let i = 0; i < arcs; i++) {
    const start = randomOnSphere()
    let end = randomOnSphere()
    while (start.angleTo(end) < 0.6 || start.angleTo(end) > 1.9) end = randomOnSphere()
    const control = start
      .clone()
      .add(end)
      .normalize()
      .multiplyScalar(radius * (1 + start.angleTo(end) * 0.22))
    const points = new THREE.QuadraticBezierCurve3(start, control, end).getPoints(80)
    const geometry = new THREE.BufferGeometry().setFromPoints(points)
    geometry.setAttribute('aProgress', new THREE.Float32BufferAttribute(points.map((_, k) => k / 80), 1))
    geometry.setAttribute('aPhase', new THREE.Float32BufferAttribute(points.map(() => i / arcs), 1))
    arcGeometries.push(geometry)
    globe.add(new THREE.Line(geometry, arcMaterial))
    endpoints.push(start.x, start.y, start.z, end.x, end.y, end.z)
  }

  const markerGeometry = new THREE.BufferGeometry()
  markerGeometry.setAttribute('position', new THREE.Float32BufferAttribute(endpoints, 3))
  markerGeometry.setAttribute('aScale', new THREE.Float32BufferAttribute(endpoints.map(() => 1), 1))
  markerGeometry.setAttribute('aAlpha', new THREE.Float32BufferAttribute(endpoints.map(() => 1), 1))
  const markerMaterial = dotMaterial(6.5)
  globe.add(new THREE.Points(markerGeometry, markerMaterial))

  let fade = 1

  function setColors(primary: Color, surface: Color) {
    for (const material of [landMaterial, markerMaterial, arcMaterial, haloMaterial]) {
      material.uniforms.uColor.value.copy(primary)
      material.blending = THREE.AdditiveBlending
      material.needsUpdate = true
    }
    landMaterial.userData.base = 0.85
    arcMaterial.userData.base = 0.95
    haloMaterial.userData.base = 0.45
    markerMaterial.userData.base = 1
    coreMaterial.color.copy(surface)
    coreMaterial.userData.base = 0.82
    setFade(fade)
  }

  function setFade(value: number) {
    fade = value
    landMaterial.uniforms.uOpacity.value = (landMaterial.userData.base ?? 1) * (0.55 + value * 0.45)
    arcMaterial.uniforms.uOpacity.value = (arcMaterial.userData.base ?? 1) * value
    markerMaterial.uniforms.uOpacity.value = value
    haloMaterial.uniforms.uOpacity.value = (haloMaterial.userData.base ?? 1) * value
    coreMaterial.opacity = (coreMaterial.userData.base ?? 1) * value
  }

  function setInside(value: number) {
    landMaterial.uniforms.uInside.value = value
    markerMaterial.uniforms.uInside.value = value
  }

  function setProbe(direction: { x: number; y: number; z: number }, strength: number) {
    for (const material of [landMaterial, markerMaterial]) {
      material.uniforms.uProbe.value.set(direction.x, direction.y, direction.z)
      material.uniforms.uProbeStrength.value = strength
    }
    haloMaterial.uniforms.uBoost.value = strength * 0.9
  }

  function setTime(time: number) {
    arcMaterial.uniforms.uTime.value = time
  }

  function dispose() {
    for (const item of [landGeometry, coreGeometry, haloGeometry, markerGeometry, ...arcGeometries]) item.dispose()
    for (const item of [landMaterial, coreMaterial, haloMaterial, arcMaterial, markerMaterial]) item.dispose()
  }

  return { root, globe, setColors, setFade, setInside, setProbe, setTime, dispose }
}

export function themeColors(THREE: Three) {
  const style = getComputedStyle(document.documentElement)
  const read = (name: string, fallback: string) => new THREE.Color(style.getPropertyValue(name).trim() || fallback)
  return {
    primary: read('--sn-color-primary', '#888888'),
    surface: read('--sn-color-surface', '#000000')
  }
}
