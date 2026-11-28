<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { createGlobe, themeColors } from '../globe'
import { prefersReducedMotion } from '../composables/motion'
import { createRocket } from '../rocket'

export interface GlobeLayout {
  width: number
  height: number
  x: number
  y: number
  size: number
}

const props = defineProps<{ layout: GlobeLayout }>()

const host = ref<HTMLDivElement>()
const ready = ref(false)

let dispose: (() => void) | undefined
let dive: ((inward: boolean) => Promise<void>) | undefined
let relayout: (() => void) | undefined
let unmounted = false
let pendingDive: boolean | undefined

defineExpose({
  dive: (inward: boolean) => {
    if (dive) return dive(inward)
    pendingDive = inward
    return Promise.resolve()
  }
})

watch(
  () => props.layout,
  () => relayout?.(),
  { deep: true }
)

onMounted(async () => {
  const el = host.value
  if (!el) return

  const THREE = await import('../three')
  if (unmounted) return

  let renderer: InstanceType<typeof THREE.WebGLRenderer>
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' })
  } catch {
    return
  }

  const reduceMotion = prefersReducedMotion()
  const pixelRatio = Math.min(window.devicePixelRatio, 2)
  renderer.setPixelRatio(pixelRatio)
  el.appendChild(renderer.domElement)

  const radius = 2.65
  const fov = 35
  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(fov, 1, 0.05, 200)
  const world = createGlobe(THREE, pixelRatio, { radius, samples: 7000, arcs: 12 })
  world.root.rotation.set(0.32, 0, -0.18)
  scene.add(world.root)

  const starCanvas = document.createElement('canvas')
  starCanvas.width = starCanvas.height = 32
  const starContext = starCanvas.getContext('2d')!
  const starGradient = starContext.createRadialGradient(16, 16, 0, 16, 16, 16)
  starGradient.addColorStop(0, 'rgba(255, 255, 255, 1)')
  starGradient.addColorStop(0.4, 'rgba(255, 255, 255, 0.6)')
  starGradient.addColorStop(1, 'rgba(255, 255, 255, 0)')
  starContext.fillStyle = starGradient
  starContext.fillRect(0, 0, 32, 32)
  const starTexture = new THREE.CanvasTexture(starCanvas)
  const starCount = 900
  const starPositions = new Float32Array(starCount * 3)
  for (let i = 0; i < starCount; i++) {
    const distance = 6 + Math.pow(Math.random(), 0.7) * 34
    const theta = Math.random() * Math.PI * 2
    const phi = Math.acos(Math.random() * 2 - 1)
    starPositions[i * 3] = distance * Math.sin(phi) * Math.cos(theta)
    starPositions[i * 3 + 1] = distance * Math.cos(phi)
    starPositions[i * 3 + 2] = distance * Math.sin(phi) * Math.sin(theta)
  }
  const starGeometry = new THREE.BufferGeometry()
  starGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3))
  const starMaterial = new THREE.PointsMaterial({ size: 0.12, map: starTexture, transparent: true, depthWrite: false })
  const stars = new THREE.Points(starGeometry, starMaterial)
  scene.add(stars)

  const rocket = createRocket(THREE, starTexture, 0.3)
  scene.add(rocket.root, rocket.trail)
  let flight = new THREE.CatmullRomCurve3([new THREE.Vector3(), new THREE.Vector3(0, 0, -1)])
  const flightDirection = new THREE.Vector3()
  const flightSpeed = 0.58
  const flightPause = 6
  let flightDuration = 45
  let flightAngle = Math.random() * Math.PI * 2
  let flightTilt = 0.35
  let flightRoll = 0
  let flightClock = -1.6
  const probe = new THREE.Vector3()
  const viewAxis = new THREE.Vector3(0, 0, 1)
  const side = new THREE.Vector3()
  const face = new THREE.Vector3()
  const basis = new THREE.Matrix4()
  const aim = new THREE.Quaternion()
  let snapAim = true
  const onScreen = new THREE.Vector3()

  function newOrbit() {
    flightTilt = 0.26 + Math.random() * 0.2
    flightRoll = (Math.random() - 0.5) * 0.6
  }

  newOrbit()

  function planFlight() {
    const { width, height, x, y } = props.layout
    if (!width || !height) return
    const perPixel = (z: number) => (2 * (restZ - z) * Math.tan(THREE.MathUtils.degToRad(fov / 2))) / height
    const startZ = -1.2
    const margin = 90
    const dx = Math.cos(flightAngle)
    const dy = -Math.sin(flightAngle)
    const reachX = dx > 0.001 ? (width + margin - x) / dx : dx < -0.001 ? (-margin - x) / dx : Infinity
    const reachY = dy > 0.001 ? (height + margin - y) / dy : dy < -0.001 ? (-margin - y) / dy : Infinity
    const reach = Math.min(reachX, reachY)
    const start = new THREE.Vector3(dx * reach * perPixel(startZ), -dy * reach * perPixel(startZ), startZ)

    const orbitRadius = radius * 1.32
    const tilt = new THREE.Euler(-flightTilt, 0, flightRoll)
    const axisU = new THREE.Vector3(1, 0, 0).applyEuler(tilt)
    const axisV = new THREE.Vector3(0, 0, 1).applyEuler(tilt)
    const at = (t: number) =>
      axisU.clone().multiplyScalar(Math.cos(t) * orbitRadius).addScaledVector(axisV, Math.sin(t) * orbitRadius)
    const along = (t: number, sense: number) =>
      axisU.clone().multiplyScalar(-Math.sin(t) * sense).addScaledVector(axisV, Math.cos(t) * sense).normalize()

    let entryT = 0
    let sense = 1
    let score = -Infinity
    for (const s of [1, -1]) {
      for (let k = 0; k < 96; k++) {
        const t = (k / 96) * Math.PI * 2
        const heading = along(t, s)
        if (Math.abs(heading.z) > 0.45) continue
        const fit = heading.dot(at(t).sub(start).normalize())
        if (fit > score) {
          score = fit
          entryT = t
          sense = s
        }
      }
    }
    let sweep = Math.PI * 1.2
    let flattest = Infinity
    for (let k = 0; k <= 24; k++) {
      const w = Math.PI * (1.05 + k * 0.025)
      const z = Math.abs(along(entryT + sense * w, sense).z)
      if (z < flattest) {
        flattest = z
        sweep = w
      }
    }

    const entry = at(entryT)
    const entryHeading = along(entryT, sense)
    const span = entry.distanceTo(start)
    const points = new THREE.CubicBezierCurve3(
      start,
      start.clone().lerp(entry, 0.3),
      entry.clone().addScaledVector(entryHeading, -span * 0.65),
      entry
    ).getPoints(48)
    const steps = Math.ceil(sweep / 0.05)
    for (let k = 1; k <= steps; k++) points.push(at(entryT + (sense * sweep * k) / steps))
    const exitT = entryT + sense * sweep
    const exit = at(exitT)
    const exitHeading = along(exitT, sense)
    const outward = exit.clone().normalize()
    for (let k = 1; k <= 32; k++) {
      const d = Math.pow(k / 32, 1.2) * 18
      points.push(exit.clone().addScaledVector(exitHeading, d).addScaledVector(outward, d * d * 0.012))
    }
    flight = new THREE.CatmullRomCurve3(points, false, 'centripetal')
    flightDuration = Math.min(90, Math.max(30, flight.getLength() / flightSpeed))
  }

  let restZ = 10
  let elapsed = 0
  let last = 0
  let frame = 0
  let visible = true
  let diveFrom = 0
  let diveTo = 0
  let diveStart = 0
  let diveValue = 0
  let diveDone: (() => void) | undefined
  const diveDuration = 1700

  const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

  function applyColors() {
    const { primary, surface } = themeColors(THREE)
    world.setColors(primary, surface)
    rocket.setColors(primary)
    starMaterial.color = primary
    starMaterial.opacity = 0.55
    starMaterial.blending = THREE.AdditiveBlending
    starMaterial.needsUpdate = true
    requestRender()
  }

  function place() {
    const { width, height, x, y, size } = props.layout
    if (!width || !height || !size) return
    const e = ease(diveValue)
    const centerX = x + (width / 2 - x) * e
    const centerY = y + (height / 2 - y) * e
    camera.setViewOffset(width, height, width / 2 - centerX, height / 2 - centerY, width, height)
    camera.position.z = restZ + (0.2 - restZ) * e
    camera.fov = fov + 30 * e * e
  }

  relayout = () => {
    const { width, height, size } = props.layout
    if (!width || !height || !size) return
    renderer.setSize(width, height, false)
    camera.aspect = width / height
    const visibleHeight = (2 * radius * height) / size
    restZ = visibleHeight / (2 * Math.tan(THREE.MathUtils.degToRad(fov / 2)))
    planFlight()
    place()
    camera.updateProjectionMatrix()
    requestRender()
  }

  function renderFrame(time: number) {
    frame = 0
    const delta = last ? Math.min(0.05, (time - last) / 1000) : 0
    last = time

    let diving = false
    if (diveStart) {
      const t = Math.min(1, (time - diveStart) / diveDuration)
      diveValue = diveFrom + (diveTo - diveFrom) * t
      diving = t < 1
      if (!diving) {
        diveStart = 0
        diveDone?.()
        diveDone = undefined
      }
    }

    if (!reduceMotion) elapsed += delta * (1 + Math.sin(Math.PI * ease(diveValue)) * 3)
    world.globe.rotation.y = elapsed * 0.07
    stars.rotation.y = elapsed * 0.012
    stars.rotation.x = elapsed * 0.004
    world.setTime(reduceMotion ? 2.2 : elapsed)
    const e = ease(diveValue)
    world.setFade(1 - e * 0.2)
    if (!reduceMotion) {
      flightClock += delta
      if (flightClock > flightDuration + flightPause) {
        flightClock = 0
        flightAngle += (Math.PI / 3) * (1 + Math.random() * 4)
        newOrbit()
        planFlight()
        snapAim = true
        rocket.clear()
      }
      const u = Math.min(1, Math.max(0, flightClock / flightDuration))
      const p = flight.getUtoTmapping(u, 0)
      flight.getPoint(p, rocket.root.position)
      rocket.root.position.y += Math.sin(flightClock * 0.7) * 0.05
      flight.getTangent(p, flightDirection)
      side.crossVectors(flightDirection, viewAxis)
      if (side.lengthSq() < 1e-4) side.set(1, 0, 0)
      side.normalize()
      face.crossVectors(side, flightDirection).normalize()
      basis.makeBasis(side, flightDirection, face)
      aim.setFromRotationMatrix(basis)
      if (snapAim) rocket.root.quaternion.copy(aim)
      else rocket.root.quaternion.slerp(aim, 1 - Math.exp(-delta * 2.2))
      snapAim = false
      const flying = flightClock > 0 && flightClock < flightDuration
      onScreen.copy(rocket.root.position).project(camera)
      if (flying && u > 0.5 && (Math.abs(onScreen.x) > 1.15 || Math.abs(onScreen.y) > 1.15 || onScreen.z > 1)) {
        flightClock = flightDuration
      }
      const arrive = flying && flightClock < flightDuration ? Math.min(1, u / 0.04) * (1 - Math.max(0, (u - 0.985) / 0.015)) : 0
      rocket.setFade(arrive * Math.max(0, 1 - e * 1.6))
      probe.copy(rocket.root.position)
      const altitude = probe.length()
      world.root.updateMatrixWorld()
      world.globe.worldToLocal(probe).normalize()
      const near = Math.min(1, Math.max(0, (radius * 1.75 - altitude) / (radius * 0.45)))
      world.setProbe(probe, near * arrive * Math.max(0, 1 - e * 1.6))
      rocket.update(delta)
    }
    world.setInside(Math.min(1, Math.max(0, (e - 0.55) / 0.35)))
    place()
    camera.updateProjectionMatrix()
    renderer.render(scene, camera)

    if ((diving || !reduceMotion) && visible && !document.hidden) frame = requestAnimationFrame(renderFrame)
  }

  function requestRender() {
    if (!frame && (visible || diveStart)) frame = requestAnimationFrame(renderFrame)
  }

  dive = (inward: boolean) =>
    new Promise<void>((resolve) => {
      diveFrom = diveValue
      diveTo = inward ? 1 : 0
      if (reduceMotion) {
        diveValue = diveTo
        requestRender()
        resolve()
        return
      }
      diveDone?.()
      diveDone = resolve
      diveStart = performance.now()
      last = 0
      requestRender()
    })

  function onVisibility() {
    if (!document.hidden) {
      last = 0
      requestRender()
    }
  }

  const viewObserver = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    if (visible) {
      last = 0
      requestRender()
    }
  })
  viewObserver.observe(el)
  document.addEventListener('visibilitychange', onVisibility)

  dispose = () => {
    cancelAnimationFrame(frame)
    diveDone?.()
    viewObserver.disconnect()
    document.removeEventListener('visibilitychange', onVisibility)
    world.dispose()
    rocket.dispose()
    starGeometry.dispose()
    starMaterial.dispose()
    starTexture.dispose()
    renderer.dispose()
    renderer.domElement.remove()
  }

  relayout()
  applyColors()
  if (pendingDive !== undefined) {
    diveValue = diveFrom = diveTo = pendingDive ? 1 : 0
    pendingDive = undefined
    requestRender()
  }
  ready.value = true
})

onBeforeUnmount(() => {
  unmounted = true
  dispose?.()
})
</script>

<template>
  <div ref="host" class="sn-scene" :class="{ 'is-ready': ready }" aria-hidden="true" />
</template>
