import { useEffect, useRef } from 'react'
import * as THREE from 'three'

const LAYERS = [
  {
    z: -70,
    color: '#d9c6a8',
    snow: '#fbf7ee',
    snowRatio: 0.3,
    peaks: [
      [-64, 30, 20], [-38, 36, 22], [-12, 28, 19], [16, 34, 21], [44, 27, 18], [70, 31, 20],
    ],
  },
  {
    z: -52,
    color: '#c39a72',
    snow: '#f4e8d4',
    snowRatio: 0.26,
    peaks: [
      [-58, 22, 15], [-30, 26, 16], [-2, 20, 14], [28, 24, 16], [56, 19, 14],
    ],
  },
  {
    z: -36,
    color: '#9c6a48',
    snow: '#e2c9a8',
    snowRatio: 0.18,
    peaks: [
      [-50, 15, 12], [-20, 18, 13], [10, 14, 11], [40, 16, 12], [66, 13, 11],
    ],
  },
  {
    z: -20,
    color: '#52683f',
    snow: '#8a9a63',
    snowRatio: 0.1,
    peaks: [
      [-56, 8, 14], [-24, 9, 15], [8, 7, 13], [38, 8.5, 14], [64, 7, 12],
    ],
  },
]

export default function Mountains3D({ className = '' }) {
  const hostRef = useRef(null)

  useEffect(() => {
    const host = hostRef.current
    if (!host) return undefined
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const scene = new THREE.Scene()
    scene.fog = new THREE.Fog(0xf5ebdb, 75, 210)

    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 260)
    camera.position.set(0, 8.2, 34)
    camera.lookAt(0, 5.2, 0)

    let renderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
    } catch (err) {
      return undefined
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.domElement.style.width = '100%'
    renderer.domElement.style.height = '100%'
    renderer.domElement.style.display = 'block'
    host.appendChild(renderer.domElement)

    scene.add(new THREE.HemisphereLight(0xfff5e6, 0x7d5a40, 1.35))
    const sunLight = new THREE.DirectionalLight(0xffe2b8, 1.1)
    sunLight.position.set(-30, 34, 6)
    scene.add(sunLight)

    const disposables = []

    // sun + halo
    const sunGeo = new THREE.CircleGeometry(6.5, 64)
    const sunMat = new THREE.MeshBasicMaterial({ color: 0xf8cd85, transparent: true, opacity: 0.85 })
    const sun = new THREE.Mesh(sunGeo, sunMat)
    sun.position.set(-30, 24, -120)
    const haloGeo = new THREE.CircleGeometry(15, 64)
    const haloMat = new THREE.MeshBasicMaterial({ color: 0xf9dcb0, transparent: true, opacity: 0.2 })
    const halo = new THREE.Mesh(haloGeo, haloMat)
    halo.position.set(-30, 24, -121)
    scene.add(halo, sun)
    disposables.push(sunGeo, sunMat, haloGeo, haloMat)

    // ground
    const groundGeo = new THREE.PlaneGeometry(400, 200)
    const groundMat = new THREE.MeshBasicMaterial({ color: 0xefe1c9 })
    const ground = new THREE.Mesh(groundGeo, groundMat)
    ground.rotation.x = -Math.PI / 2
    ground.position.y = -8.4
    scene.add(ground)
    disposables.push(groundGeo, groundMat)

    const buildPeak = (x, h, r, z, color, snow, snowRatio, tilt) => {
      const group = new THREE.Group()
      const geo = new THREE.ConeGeometry(r, h, 7, 1)
      const mat = new THREE.MeshStandardMaterial({ color, flatShading: true, roughness: 0.96, metalness: 0 })
      const peak = new THREE.Mesh(geo, mat)
      peak.position.y = h / 2
      peak.scale.set(1.25, 1, 0.85)
      peak.rotation.y = tilt
      group.add(peak)

      const capH = h * snowRatio
      const capGeo = new THREE.ConeGeometry(r * (1 - snowRatio * 0.75), capH, 7, 1)
      const capMat = new THREE.MeshStandardMaterial({ color: snow, flatShading: true, roughness: 0.9 })
      const cap = new THREE.Mesh(capGeo, capMat)
      cap.position.y = h - capH / 2 - 0.15
      cap.scale.set(1.25, 1, 0.85)
      cap.rotation.y = tilt
      group.add(cap)

      group.position.set(x, -8.4, z)
      disposables.push(geo, mat, capGeo, capMat)
      return group
    }

    LAYERS.forEach((layer, li) => {
      layer.peaks.forEach(([x, h, r], i) => {
        const tilt = (i * 1.13 + li * 0.6) % Math.PI
        const jx = (i % 2 === 0 ? 1 : -1) * (2 + (i % 3))
        const jz = ((i * 7) % 9) - 4
        const jh = h * (0.86 + ((i * 3) % 5) * 0.07)
        const peak = buildPeak(x + jx, jh, r * (0.9 + ((i * 5) % 4) * 0.06), layer.z + jz, layer.color, layer.snow, layer.snowRatio, tilt)
        peak.rotation.z = ((i % 3) - 1) * 0.03
        scene.add(peak)
      })
    })

    // dust motes
    const moteCount = 120
    const motePos = new Float32Array(moteCount * 3)
    for (let i = 0; i < moteCount; i += 1) {
      motePos[i * 3] = (Math.random() - 0.5) * 120
      motePos[i * 3 + 1] = Math.random() * 30 - 4
      motePos[i * 3 + 2] = (Math.random() - 0.5) * 70 - 10
    }
    const moteGeo = new THREE.BufferGeometry()
    moteGeo.setAttribute('position', new THREE.BufferAttribute(motePos, 3))
    const moteMat = new THREE.PointsMaterial({ color: 0xfff4e2, size: 0.22, transparent: true, opacity: 0.45, depthWrite: false })
    const motes = new THREE.Points(moteGeo, moteMat)
    scene.add(motes)
    disposables.push(moteGeo, moteMat)

    const pointer = { x: 0, y: 0 }
    const onPointer = (e) => {
      pointer.x = (e.clientX / window.innerWidth - 0.5) * 2
      pointer.y = (e.clientY / window.innerHeight - 0.5) * 2
    }
    if (!reduced) window.addEventListener('pointermove', onPointer, { passive: true })

    const resize = () => {
      const w = host.clientWidth || 1
      const h = host.clientHeight || 1
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(host)

    const clock = new THREE.Clock()
    let raf = 0
    const render = () => {
      const t = clock.getElapsedTime()
      const scroll = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1.2)
      const targetX = pointer.x * 1.6 + Math.sin(t * 0.09) * 0.6
      const targetY = 8.2 - pointer.y * 0.4 + scroll * 1.2
      camera.position.x += (targetX - camera.position.x) * 0.035
      camera.position.y += (targetY - camera.position.y) * 0.05
      camera.lookAt(0, 5.2 + scroll * 0.6, 0)
      motes.rotation.y = t * 0.01
      renderer.render(scene, camera)
      raf = window.requestAnimationFrame(render)
    }

    if (reduced) renderer.render(scene, camera)
    else render()

    return () => {
      window.cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onPointer)
      ro.disconnect()
      disposables.forEach((d) => d.dispose())
      renderer.dispose()
      if (renderer.domElement.parentNode === host) host.removeChild(renderer.domElement)
    }
  }, [])

  return <div ref={hostRef} className={className} aria-hidden="true" />
}
