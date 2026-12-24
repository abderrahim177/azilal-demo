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
    const ridge =
      0.74 +
      0.2 * Math.sin(x * 0.075 + phase) +
      0.11 * Math.sin(x * 0.19 + phase * 1.6) +
      0.05 * Math.cos(x * 0.42 - phase * 0.8)
    let h = height * Math.max(0, ridge) * Math.pow(t, 1.15)
    h = Math.round(h / step) * step
    pos.setY(i, h)
    const mix = THREE.MathUtils.clamp(h / (height * 1.02), 0, 1)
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
    scene.fog = new THREE.Fog(0xf5ebdb, 34, 128)

    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 220)
    camera.position.set(0, 5.4, 25)
    camera.lookAt(0, 2.4, 0)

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

    const hemi = new THREE.HemisphereLight(0xfff4e2, 0x7a563c, 1.25)
    const sunLight = new THREE.DirectionalLight(0xffe0b4, 1.15)
    sunLight.position.set(-22, 26, 12)
    scene.add(hemi, sunLight)

    // sun disc + halo
    const sunGeo = new THREE.CircleGeometry(5.4, 64)
    const sunMat = new THREE.MeshBasicMaterial({ color: 0xf7c976, transparent: true, opacity: 0.9 })
    const sun = new THREE.Mesh(sunGeo, sunMat)
    sun.position.set(-21, 16, -76)
    const haloGeo = new THREE.CircleGeometry(13, 64)
    const haloMat = new THREE.MeshBasicMaterial({ color: 0xf7d9a8, transparent: true, opacity: 0.22 })
    const halo = new THREE.Mesh(haloGeo, haloMat)
    halo.position.set(-21, 16, -76.5)
    scene.add(halo, sun)

    const ridges = [
      buildRidge({ width: 260, depth: 70, segX: 190, segZ: 34, height: 19, step: 0.6, base: '#d3bd9d', snow: '#fbf6ec', phase: 0.7, z: -84, y: -7 }),
      buildRidge({ width: 220, depth: 58, segX: 170, segZ: 30, height: 14, step: 0.5, base: '#bd9670', snow: '#f2e6d1', phase: 2.1, z: -60, y: -6.4 }),
      buildRidge({ width: 190, depth: 46, segX: 150, segZ: 26, height: 9, step: 0.4, base: '#96674a', snow: '#dcc4a4', phase: 3.6, z: -38, y: -5.8 }),
      buildRidge({ width: 165, depth: 34, segX: 130, segZ: 20, height: 4.8, step: 0.3, base: '#4e6641', snow: '#82955b', phase: 5.2, z: -18, y: -5.2 }),
    ]
    ridges.forEach((r) => scene.add(r))

    // dust / snow motes
    const moteCount = 140
    const motePos = new Float32Array(moteCount * 3)
    for (let i = 0; i < moteCount; i += 1) {
      motePos[i * 3] = (Math.random() - 0.5) * 90
      motePos[i * 3 + 1] = Math.random() * 26
      motePos[i * 3 + 2] = (Math.random() - 0.5) * 60 - 6
    }
    const moteGeo = new THREE.BufferGeometry()
    moteGeo.setAttribute('position', new THREE.BufferAttribute(motePos, 3))
    const moteMat = new THREE.PointsMaterial({ color: 0xfff3e0, size: 0.14, transparent: true, opacity: 0.4, depthWrite: false })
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
      const targetX = pointer.x * 1.4 + Math.sin(t * 0.08) * 0.5
      const targetY = 5.4 + pointer.y * -0.35 + scroll * 1.4
      camera.position.x += (targetX - camera.position.x) * 0.035
      camera.position.y += (targetY - camera.position.y) * 0.05
      camera.lookAt(0, 2.4 + scroll * 0.6, 0)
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
