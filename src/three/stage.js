import * as THREE from 'three'

/** Renderer + kamera + loop animasi di dalam sebuah elemen. Kembalikan dispose() untuk React */
export function createStage(container, fov, isStill) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
  const canvas = renderer.domElement
  canvas.style.cssText = 'display:block;width:100%;height:100%'
  container.append(canvas)

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(fov, 1, 0.1, 200)
  scene.add(new THREE.HemisphereLight(0xffffff, 0x2a5a80, 1.6))
  const sun = new THREE.DirectionalLight(0xffffff, 1.6)
  sun.position.set(3, 6, 7)
  scene.add(sun)

  let visible = true
  let frame = 0
  const observer = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
  observer.observe(container)

  const run = (update) => {
    let width = 0
    let height = 0
    let last = 0
    let time = 0
    const loop = (now) => {
      frame = requestAnimationFrame(loop)
      const dt = Math.min(0.05, (now - last) / 1000 || 0)
      last = now
      if (!visible) return
      if (container.clientWidth !== width || container.clientHeight !== height) {
        width = container.clientWidth
        height = container.clientHeight
        renderer.setSize(width, height, false)
        camera.aspect = width / height || 1
        camera.updateProjectionMatrix()
      }
      const still = isStill()
      if (!still) time += dt
      update(time, still ? 0 : dt, width / height || 1)
      renderer.render(scene, camera)
    }
    frame = requestAnimationFrame(loop)
  }

  const dispose = () => {
    cancelAnimationFrame(frame)
    observer.disconnect()
    scene.traverse((o) => o.geometry?.dispose())
    renderer.dispose()
    renderer.forceContextLoss()
    canvas.remove()
  }

  return { scene, camera, canvas, run, dispose }
}
