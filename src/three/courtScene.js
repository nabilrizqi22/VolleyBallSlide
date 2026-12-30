import * as THREE from 'three'
import { createStage } from './stage.js'
import { createVolleyball } from './volleyball.js'

const VIEWS = { miring: [0, 13, 23], samping: [0, 6, 25], atas: [0, 30, 0.01] }
const YAW = { miring: -0.55, samping: 0, atas: 0 }

/** Lapangan 18 x 9 m dengan net 2,35 m dan reli sederhana */
export function createCourtScene(container, isStill) {
  const stage = createStage(container, 36, isStill)
  const { scene, camera, canvas } = stage
  const court = new THREE.Group()
  scene.add(court)
  const box = (w, h, d, col, x = 0, y = 0, z = 0) => {
    const m = new THREE.Mesh(
      new THREE.BoxGeometry(w, h, d),
      new THREE.MeshStandardMaterial({ color: col, roughness: 0.9 }),
    )
    m.position.set(x, y, z)
    court.add(m)
    return m
  }
  box(22, 0.2, 13, 0x0b4f5c, 0, -0.14)
  box(18, 0.06, 9, 0xe9862b, 0, 0)
  for (const z of [-4.5, 4.5]) box(18.1, 0.03, 0.09, 0xffffff, 0, 0.045, z)
  for (const x of [-9, -3, 0, 3, 9]) box(0.09, 0.03, 9, 0xffffff, x, 0.045, 0)
  const NET = 2.35
  for (const z of [-5, 5]) box(0.18, NET + 0.35, 0.18, 0xdfe9ea, 0, (NET + 0.35) / 2, z)
  for (let y = NET - 1; y <= NET + 0.001; y += 0.2) box(0.02, 0.02, 10, 0xdfe9ea, 0, y, 0)
  for (let z = -5; z <= 5; z += 0.25) box(0.02, 1, 0.02, 0xdfe9ea, 0, NET - 0.5, z)
  box(0.06, 0.12, 10, 0xffffff, 0, NET, 0)
  for (const z of [-4.5, 4.5])
    for (let i = 0; i < 8; i++) box(0.07, 0.1, 0.07, i % 2 ? 0xffffff : 0xd64545, 0, NET + 0.05 + i * 0.1, z)
  const player = (x, z, col) => {
    const p = new THREE.Group()
    const m = new THREE.MeshStandardMaterial({ color: col })
    const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.28, 0.8, 4, 12), m)
    body.position.y = 0.72
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.22, 16, 12), m)
    head.position.y = 1.6
    p.add(body, head)
    p.position.set(x, 0, z)
    court.add(p)
    return p
  }
  const L = [
      [-7.5, -3],
      [-5, 2.6],
      [-2, -2],
      [-1.6, 1.8],
      [-6.5, 0],
      [-4, -0.5],
    ],
    A = L.map(([x, z]) => player(x, z, 0x14c2b4)),
    Bp = L.map(([x, z]) => player(-x, -z, 0xf7f4ea))
  const vb = createVolleyball(0.34)
  court.add(vb)
  const path = [A[0], Bp[2], A[1], Bp[5], A[3], Bp[0], A[4], Bp[3]].map((p) => [
    p.position.x,
    p.position.z,
    p,
  ])

  let yaw = YAW.miring
  let view = 'miring'
  let drag = null
  canvas.style.cursor = 'grab'
  canvas.style.touchAction = 'pan-y'
  canvas.onpointerdown = (e) => {
    drag = { x: e.clientX, yaw }
    canvas.setPointerCapture(e.pointerId)
  }
  canvas.onpointermove = (e) => {
    if (drag) yaw = drag.yaw + (e.clientX - drag.x) * 0.008
  }
  canvas.onpointerup = canvas.onpointercancel = () => (drag = null)

  stage.run((t, dt, aspect) => {
    const T = 1.35
    const i = Math.floor(t / T) % path.length
    const k = (t % T) / T
    const a = path[i]
    const b = path[(i + 1) % path.length]
    vb.position.set(a[0] + (b[0] - a[0]) * k, 2.1 + Math.sin(k * Math.PI) * 2.4, a[1] + (b[1] - a[1]) * k)
    vb.rotation.x += dt * 6
    vb.rotation.z += dt * 3
    path.forEach((q) => (q[2].position.y = 0))
    a[2].position.y = Math.max(0, 0.5 - k * 2.5)
    b[2].position.y = k > 0.8 ? (k - 0.8) * 2.5 : 0
    court.rotation.y = yaw
    const fit = Math.max(0.8, 1.55 / aspect)
    camera.position.fromArray(VIEWS[view]).multiplyScalar(fit)
    camera.lookAt(0, 0, 0)
  })

  const setView = (next) => {
    view = next
    yaw = YAW[next]
  }
  return { setView, dispose: stage.dispose }
}
