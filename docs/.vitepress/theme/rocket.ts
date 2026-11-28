import type { BufferGeometry, Color, Texture } from 'three'

type Three = typeof import('./three')

const HULL: [number, number][] = [
  [0, -0.84],
  [0.17, -0.86],
  [0.25, -0.76],
  [0.29, -0.48],
  [0.3, -0.06],
  [0.29, 0.32],
  [0.25, 0.6],
  [0.18, 0.84],
  [0.1, 1.03],
  [0.035, 1.16],
  [0, 1.2]
]

const BELL: [number, number][] = [
  [0.15, -0.84],
  [0.13, -0.9],
  [0.15, -0.97],
  [0.2, -1.04],
  [0.23, -1.08]
]

const FIN: [number, number][] = [
  [0.29, -0.24],
  [0.56, -0.7],
  [0.6, -1],
  [0.27, -0.82]
]

const flameVertex = `
  uniform float uTime;
  uniform float uLength;
  varying float vAlong;
  varying float vRim;
  void main() {
    vAlong = clamp(-position.y / uLength, 0.0, 1.0);
    vec3 p = position;
    float flicker = 1.0 + sin(uTime * 31.0 + p.y * 9.0) * 0.06 + sin(uTime * 17.0) * 0.05;
    p.y *= flicker;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vec3 n = normalize(normalMatrix * normal);
    vRim = abs(dot(n, normalize(-mv.xyz)));
    gl_Position = projectionMatrix * mv;
  }
`

const flameFragment = `
  uniform vec3 uColor;
  uniform float uOpacity;
  uniform float uCore;
  varying float vAlong;
  varying float vRim;
  void main() {
    float body = pow(1.0 - vAlong, 1.8) * smoothstep(0.0, 0.08, vAlong + 0.02);
    vec3 tint = mix(uColor, vec3(1.0), uCore * (1.0 - vAlong) * 0.6);
    gl_FragColor = vec4(tint, body * pow(vRim, 1.4) * uOpacity);
    #include <colorspace_fragment>
  }
`

export function createRocket(THREE: Three, sprite: Texture, size: number) {
  const root = new THREE.Group()
  const body = new THREE.Group()
  root.add(body)
  root.scale.setScalar(size)

  const additive = { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }
  const faceMaterial = new THREE.MeshBasicMaterial({ ...additive, side: THREE.DoubleSide })
  const glassMaterial = new THREE.MeshBasicMaterial({ ...additive, side: THREE.DoubleSide })
  const lineMaterial = new THREE.LineBasicMaterial({ ...additive })
  const nodeMaterial = new THREE.PointsMaterial({ ...additive, size: 0.07 * size, map: sprite })
  const trailMaterial = new THREE.PointsMaterial({ ...additive, size: 0.1 * size, map: sprite, vertexColors: true })
  const flameMaterials = [0.95, 0.55].map(
    (core) =>
      new THREE.ShaderMaterial({
        ...additive,
        vertexShader: flameVertex,
        fragmentShader: flameFragment,
        uniforms: {
          uColor: { value: new THREE.Color() },
          uOpacity: { value: 0 },
          uTime: { value: 0 },
          uLength: { value: 1 },
          uCore: { value: core }
        }
      })
  )

  const geometries: BufferGeometry[] = []
  const nodes = new Map<string, [number, number, number]>()

  function part(geometry: BufferGeometry, material = faceMaterial, nodeEvery = 1) {
    geometries.push(geometry)
    body.add(new THREE.Mesh(geometry, material))
    const edges = new THREE.EdgesGeometry(geometry, 6)
    geometries.push(edges)
    body.add(new THREE.LineSegments(edges, lineMaterial))
    const position = edges.getAttribute('position')
    for (let i = 0; i < position.count; i += nodeEvery) {
      const point: [number, number, number] = [position.getX(i), position.getY(i), position.getZ(i)]
      nodes.set(point.map((v) => v.toFixed(3)).join(), point)
    }
  }

  const lathe = (profile: [number, number][], segments: number) =>
    new THREE.LatheGeometry(
      profile.map(([x, y]) => new THREE.Vector2(x, y)),
      segments
    )

  part(lathe(HULL, 10))
  part(lathe(BELL, 10))

  for (let k = 0; k < 4; k++) {
    const angle = (k / 4) * Math.PI * 2 + Math.PI / 4
    const points = FIN.map(([r, y]) => [Math.cos(angle) * r, y, Math.sin(angle) * r])
    const fin = new THREE.BufferGeometry()
    fin.setAttribute('position', new THREE.Float32BufferAttribute([0, 1, 3, 1, 2, 3].flatMap((i) => points[i]), 3))
    part(fin)
  }

  const ring = new THREE.RingGeometry(0.085, 0.12, 12, 1)
  ring.translate(0, 0.34, 0.297)
  part(ring, faceMaterial, 2)

  const glass = new THREE.CircleGeometry(0.085, 12)
  glass.translate(0, 0.34, 0.3)
  geometries.push(glass)
  body.add(new THREE.Mesh(glass, glassMaterial))

  const nodeGeometry = new THREE.BufferGeometry()
  nodeGeometry.setAttribute('position', new THREE.Float32BufferAttribute([...nodes.values()].flat(), 3))
  geometries.push(nodeGeometry)
  body.add(new THREE.Points(nodeGeometry, nodeMaterial))

  const flames = [
    { radius: 0.2, length: 1.15 },
    { radius: 0.1, length: 0.62 }
  ].map(({ radius, length }, i) => {
    const geometry = new THREE.CylinderGeometry(radius, radius * 0.08, length, 16, 6, true)
    geometry.translate(0, -length / 2, 0)
    geometries.push(geometry)
    flameMaterials[i].uniforms.uLength.value = length
    const mesh = new THREE.Mesh(geometry, flameMaterials[i])
    mesh.position.y = -1.05
    root.add(mesh)
    return mesh
  })

  const nozzleTip = new THREE.Object3D()
  nozzleTip.position.set(0, -1.5, 0)
  root.add(nozzleTip)

  const trailCount = 220
  const life = 2.6
  const trailPositions = new Float32Array(trailCount * 3)
  const trailColors = new Float32Array(trailCount * 4)
  const velocities = new Float32Array(trailCount * 3)
  const ages = new Float32Array(trailCount).fill(life)
  const strengths = new Float32Array(trailCount)
  const trailGeometry = new THREE.BufferGeometry()
  trailGeometry.setAttribute('position', new THREE.BufferAttribute(trailPositions, 3))
  trailGeometry.setAttribute('color', new THREE.BufferAttribute(trailColors, 4))
  geometries.push(trailGeometry)
  const trail = new THREE.Points(trailGeometry, trailMaterial)
  trail.frustumCulled = false

  const color = new THREE.Color()
  const tip = new THREE.Vector3()
  const back = new THREE.Vector3()
  let cursor = 0
  let pending = 0
  let clock = 0
  let fade = 0

  function setColors(primary: Color) {
    color.copy(primary)
    for (const material of [faceMaterial, glassMaterial, lineMaterial, nodeMaterial]) material.color.copy(primary)
    for (const material of flameMaterials) material.uniforms.uColor.value.copy(primary)
    setFade(fade)
  }

  function setFade(value: number) {
    fade = value
    root.visible = value > 0.001
    faceMaterial.opacity = 0.07 * value
    glassMaterial.opacity = 0.35 * value
    lineMaterial.opacity = 0.7 * value
    nodeMaterial.opacity = 0.95 * value
    flameMaterials[0].uniforms.uOpacity.value = 0.55 * value
    flameMaterials[1].uniforms.uOpacity.value = 0.9 * value
  }

  function update(delta: number) {
    clock += delta
    body.rotation.y = clock * 0.22
    for (const material of flameMaterials) material.uniforms.uTime.value = clock
    flames[0].scale.set(1, 1 + Math.sin(clock * 5.3) * 0.05, 1)

    if (fade > 0.02) {
      root.updateMatrixWorld()
      nozzleTip.getWorldPosition(tip)
      back.set(0, -1, 0).applyQuaternion(root.quaternion)
      pending += delta * 60
      while (pending >= 1) {
        pending -= 1
        const i = cursor
        cursor = (cursor + 1) % trailCount
        ages[i] = Math.random() * 0.1
        strengths[i] = fade * (0.5 + Math.random() * 0.5)
        trailPositions[i * 3] = tip.x
        trailPositions[i * 3 + 1] = tip.y
        trailPositions[i * 3 + 2] = tip.z
        const speed = (0.12 + Math.random() * 0.18) * size
        const drift = 0.1 * size
        velocities[i * 3] = back.x * speed + (Math.random() - 0.5) * drift
        velocities[i * 3 + 1] = back.y * speed + (Math.random() - 0.5) * drift
        velocities[i * 3 + 2] = back.z * speed + (Math.random() - 0.5) * drift
      }
    } else {
      pending = 0
    }

    for (let i = 0; i < trailCount; i++) {
      ages[i] = Math.min(life, ages[i] + delta)
      const t = ages[i] / life
      trailPositions[i * 3] += velocities[i * 3] * delta
      trailPositions[i * 3 + 1] += velocities[i * 3 + 1] * delta
      trailPositions[i * 3 + 2] += velocities[i * 3 + 2] * delta
      trailColors[i * 4] = color.r
      trailColors[i * 4 + 1] = color.g
      trailColors[i * 4 + 2] = color.b
      trailColors[i * 4 + 3] = Math.pow(1 - t, 2.4) * strengths[i] * 0.7
    }
    trailGeometry.attributes.position.needsUpdate = true
    trailGeometry.attributes.color.needsUpdate = true
  }

  function clear() {
    ages.fill(life)
    trailColors.fill(0)
    trailGeometry.attributes.color.needsUpdate = true
  }

  function dispose() {
    for (const geometry of geometries) geometry.dispose()
    for (const material of [faceMaterial, glassMaterial, lineMaterial, nodeMaterial, trailMaterial, ...flameMaterials]) {
      material.dispose()
    }
  }

  return { root, trail, setColors, setFade, update, clear, dispose }
}
