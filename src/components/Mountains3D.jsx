import { useEffect, useRef } from 'react'
import * as THREE from 'three'

function buildRidge({ width, depth, segX, segZ, height, step, base, snow, phase, z, y }) {
  const geometry = new THREE.PlaneGeometry(width, depth, segX, segZ)
  geometry.rotateX(-Math.PI / 2)
  const pos = geometry.attributes.position
  const colors = []
  const cBase = new THREE.Color(base)
  const cSnow = new THREE.Color(snow)
  const tmp = new THREE.Color()

  for (let i = 0; i < pos.count; i += 1) {
    const x = pos.getX(i)
    const zz = pos.getZ(i)
    const t = (zz + depth / 2) / depth // 0 front, 1 back
    const ridge = 0.55 + 0.45 * Math.sin(x * 0.17 + phase) * Math.cos(x * 0.06 - phase * 0.4)
    const detail = 0.16 * Math.sin(x * 0.9 + zz * 0.5 + phase) + 0.08 * Math.cos(x * 1.7 - zz * 0.3)
    let h = height * Math.max(0, ridge + detail) * Math.pow(t, 1.35)
    h = Math.round(h / step) * step
    pos.setY(i, h)
    const mix = THREE.MathUtils.clamp(h / (height * 0.92), 0, 1)
    tmp.copy(cBase).lerp(cSnow, Math.pow(mix, 3.2))
    colors.push(tmp.r, tmp.g, tmp.b)
  }
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3))
  geometry.computeVertexNormals()

  const material = new THREE.MeshStandardMaterial({
    vertexColors: true,
    flatShading: true,
    roughness: 0.96,
    metalness: 0,
  })
  const mesh = new THREE.Mesh(geometry, material)
  mesh.position.set(0, y, z)
  return mesh
}

export default function Mountains3D({ className = '' }) {
  const hostRef = useRef(null)

  useEffect(() => {
    const host = hostRef.current
    if (!host) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const scene = new THREE.Scene()
    scene.fog = new THREE.Fog(0xf4e9d8, 30, 104)

    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 220)
    camera.position.set(0, 6.4, 21)
    camera.lookAt(0, 3.4, 0)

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

    const hemi = new THREE.HemisphereLight(0xfff2dc, 0x6a4632, 1.15)
    const sunLight = new THREE.DirectionalLight(0xffd7a0, 1.6)
    sunLight.position.set(-22, 26, 12)
    scene.add(hemi, sunLight)

    // sun disc + halo
    const sunGeo = new THREE.CircleGeometry(4.6, 64)
    const sunMat = new THREE.MeshBasicMaterial({ color: 0xf7c976, transparent: true, opacity: 0.9 })
    const sun = new THREE.Mesh(sunGeo, sunMat)
    sun.position.set(-19, 14.5, -58)
    const haloGeo = new THREE.CircleGeometry(11, 64)
    const haloMat = new THREE.MeshBasicMaterial({ color: 0xf7d9a8, transparent: true, opacity: 0.22 })
    const halo = new THREE.Mesh(haloGeo, haloMat)
    halo.position.set(-19, 14.5, -58.5)
    scene.add(halo, sun)

    const ridges = [
      buildRidge({ width: 170, depth: 44, segX: 150, segZ: 26, height: 30, step: 0.55, base: '#b7a184', snow: '#f8f2e7', phase: 0.7, z: -56, y: -3 }),
      buildRidge({ width: 150, depth: 40, segX: 140, segZ: 24, height: 21, step: 0.45, base: '#9c6f4d', snow: '#efe0c9', phase: 2.1, z: -40, y: -3 }),
      buildRidge({ width: 130, depth: 34, segX: 130, segZ: 22, height: 13.5, step: 0.38, base: '#7a4e34', snow: '#d9bf9c', phase: 3.6, z: -25, y: -2.6 }),
      buildRidge({ width: 115, depth: 26, segX: 120, segZ: 18, height: 7.5, step: 0.3, base: '#3f5b3c', snow: '#7c8f5f', phase: 5.2, z: -12, y: -2.2 }),
    ]
    ridges.forEach((r) => scene.add(r))

    // dust / snow motes
    const moteCount = 260
    const motePos = new Float32Array(moteCount * 3)
    for (let i = 0; i < moteCount; i += 1) {
      motePos[i * 3] = (Math.random() - 0.5) * 90
      motePos[i * 3 + 1] = Math.random() * 26
      motePos[i * 3 + 2] = (Math.random() - 0.5) * 60 - 6
    }
    const moteGeo = new THREE.BufferGeometry()
    moteGeo.setAttribute('position', new THREE.BufferAttribute(motePos, 3))
    const moteMat = new THREE.PointsMaterial({ color: 0xfff3e0, size: 0.16, transparent: true, opacity: 0.55, depthWrite: false })
    const motes = new THREE.Points(moteGeo, moteMat)
    scene.add(motes)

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
      const scroll = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1.4)
      const targetX = pointer.x * 1.8 + Math.sin(t * 0.11) * 0.7
      const targetY = 6.4 + pointer.y * -0.5 + scroll * 1.9
      camera.position.x += (targetX - camera.position.x) * 0.035
      camera.position.y += (targetY - camera.position.y) * 0.05
      camera.lookAt(0, 3.4 + scroll * 0.8, 0)
      motes.rotation.y = t * 0.012
      motes.position.y = Math.sin(t * 0.25) * 0.4
      renderer.render(scene, camera)
      raf = window.requestAnimationFrame(render)
    }

    if (reduced) {
      renderer.render(scene, camera)
    } else {
      render()
    }

    return () => {
      window.cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onPointer)
      ro.disconnect()
      ridges.forEach((r) => {
        r.geometry.dispose()
        r.material.dispose()
      })
      moteGeo.dispose()
      moteMat.dispose()
      sunGeo.dispose()
      sunMat.dispose()
      haloGeo.dispose()
      haloMat.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === host) host.removeChild(renderer.domElement)
    }
  }, [])

  return <div ref={hostRef} className={className} aria-hidden="true" />
}
