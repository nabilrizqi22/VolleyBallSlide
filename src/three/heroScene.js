import * as THREE from 'three'
import { createStage } from './stage.js'
import { createVolleyball } from './volleyball.js'
import { fish, bull } from './mascots.js'

/** Maskot ikan dan banteng saling mengoper bola */
export function createHeroScene(container, isStill) {
  const stage = createStage(container, 30, isStill)
  const { scene, camera, canvas } = stage
  const world = new THREE.Group()
  scene.add(world)

  const spiker = fish()
  const passer = bull()
  spiker.g.position.set(-2.45, 0.1, 0)
  passer.g.position.set(2.45, -0.15, 0)
  spiker.g.rotation.y = 0.72
  passer.g.rotation.y = -0.62
  const ball = createVolleyball(0.46)
  world.add(spiker.g, passer.g, ball)

  const shadow = (x) => {
    const m = new THREE.Mesh(
      new THREE.CircleGeometry(1.25, 48),
      new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.22 }),
    )
    m.rotation.x = -Math.PI / 2
    m.position.set(x, -2.15, 0)
    world.add(m)
    return m
  }
  const spikerShadow = shadow(-2.45)
  shadow(2.45)

  let boost = 0
  let clock = 0
  let yaw = 0
  let drag = null
  const smash = () => (boost = 2.5)
  canvas.style.cursor = 'grab'
  canvas.style.touchAction = 'pan-y'
  canvas.onpointerdown = (e) => {
    drag = { x: e.clientX, yaw }
    canvas.setPointerCapture(e.pointerId)
  }
  canvas.onpointermove = (e) => {
    if (drag) yaw = Math.max(-1.3, Math.min(1.3, drag.yaw + (e.clientX - drag.x) * 0.007))
  }
  canvas.onpointerup = (e) => {
    if (drag && Math.abs(e.clientX - drag.x) < 5) smash()
    drag = null
  }
  canvas.onpointercancel = () => (drag = null)

  const a = new THREE.Vector3()
  const b = new THREE.Vector3()
  stage.run((_, dt, aspect) => {
    boost = Math.max(0, boost - dt)
    clock += dt * (boost ? 2.2 : 1)
    // fase 1: passing banteng naik, fase 2: smash ikan turun
    const k = (clock / 2.6 + 0.45) % 1
    const up = k < 0.62
    const u = up ? k / 0.62 : (k - 0.62) / 0.38
    const jump = Math.max(0, 1 - Math.abs(k - 0.62) / 0.3)
    const dip = Math.max(0, 1 - Math.min(k, 1 - k) / 0.14)

    spiker.g.position.y = 0.1 + Math.sin((jump * Math.PI) / 2) * 0.55 + Math.sin(clock * 2) * 0.05
    let swing = up ? -0.45 * Math.sin((u * Math.PI) / 2) * u : -0.45 + 1.25 * Math.min(1, u * 3.5)
    if (!up && u > 0.5) swing = 0.8 * (1 - (u - 0.5) * 2)
    spiker.hit.g.rotation.x = swing
    spiker.head.rotation.z = Math.sin(clock * 1.7) * 0.04
    passer.g.position.y = -0.15 - dip * 0.12 + Math.sin(clock * 2.4) * 0.02

    world.rotation.y = yaw
    world.updateMatrixWorld(true)
    world.worldToLocal(spiker.hit.tip.getWorldPosition(a))
    world.worldToLocal(passer.hit.tip.getWorldPosition(b))
    b.x -= 0.1
    b.y += 0.5
    a.x += 0.3
    a.y += 0.3
    if (up) {
      ball.position.lerpVectors(b, a, u)
      ball.position.y += Math.sin(u * Math.PI) * 1.5
    } else {
      ball.position.lerpVectors(a, b, u)
      ball.position.y += Math.sin(u * Math.PI) * 0.25
    }
    ball.rotation.x += dt * 4
    ball.rotation.z += dt * (up ? 3 : 11)
    spikerShadow.scale.setScalar(1 - jump * 0.35)

    const distance = Math.max(13.2, 4.05 / (Math.tan((15 * Math.PI) / 180) * aspect))
    camera.position.set(0, 1.5, distance)
    camera.lookAt(0, 0.45, 0)
  })

  return { smash, dispose: stage.dispose }
}
