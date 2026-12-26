"use client"

import React, { useEffect, useRef } from "react"
import * as THREE from "three"

/**
 * Komponen HeroThreeCanvas (v2 — Sculpted 3D Kinetic System Core)
 * Adegan Three.js 3D yang tegas, halus, dan relevan untuk Software & Applied AI Engineer:
 * - Dual-layer Geodesic Wireframe Core (outer + inner counter-rotating Icosahedron)
 * - 3 Orbital Telemetry Rings (TorusGeometry) dengan 6 satelit 3D berbayang halus
 * - Konstelasi 40 node terhubung garis tipis di sekeliling inti
 * - Responsif terhadap gerakan kursor (damped lerp) + auto-pause di luar viewport + prefers-reduced-motion
 */
export const HeroThreeCanvas: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (prefersReduced) return

    if (window.innerWidth < 768) return

    let width = container.clientWidth || 720
    let height = container.clientHeight || 520

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100)
    camera.position.set(0, 0, 10.5)

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      })
    } catch {
      return
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75))
    renderer.setSize(width, height)
    renderer.setClearColor(0x000000, 0)
    container.appendChild(renderer.domElement)

    // Soft studio lighting for 3D satellites & inner core
    const ambient = new THREE.AmbientLight(0xffffff, 0.9)
    scene.add(ambient)
    const dirLight = new THREE.DirectionalLight(0xffffff, 1.1)
    dirLight.position.set(5, 6, 8)
    scene.add(dirLight)

    const root = new THREE.Group()
    // Positioned cleanly on right side framing the portrait without obscuring left typography
    root.position.set(2.35, 0.05, 0)
    scene.add(root)

    // 1. Outer Geodesic Wireframe Sphere
    const outerGeo = new THREE.IcosahedronGeometry(2.25, 2)
    const outerMat = new THREE.MeshBasicMaterial({
      color: 0x3b5b78,
      wireframe: true,
      transparent: true,
      opacity: 0.22,
    })
    const outerMesh = new THREE.Mesh(outerGeo, outerMat)
    root.add(outerMesh)

    // 2. Inner Counter-Rotating Wireframe + Soft Solid Core
    const innerGeo = new THREE.IcosahedronGeometry(1.32, 1)
    const innerWireMat = new THREE.MeshBasicMaterial({
      color: 0x18181b,
      wireframe: true,
      transparent: true,
      opacity: 0.28,
    })
    const innerWire = new THREE.Mesh(innerGeo, innerWireMat)
    root.add(innerWire)

    const coreSolidGeo = new THREE.IcosahedronGeometry(0.95, 1)
    const coreSolidMat = new THREE.MeshStandardMaterial({
      color: 0x3b5b78,
      roughness: 0.45,
      metalness: 0.15,
      transparent: true,
      opacity: 0.14,
    })
    const coreSolid = new THREE.Mesh(coreSolidGeo, coreSolidMat)
    root.add(coreSolid)

    // 3. Three Orbital Telemetry Rings + 6 Orbiting 3D Satellites
    const ringConfigs = [
      { radius: 2.85, tiltX: Math.PI * 0.36, tiltY: 0.25, color: 0x3b5b78, opacity: 0.26, speed: 0.45 },
      { radius: 3.3, tiltX: -Math.PI * 0.28, tiltY: 0.55, color: 0x8c7a6b, opacity: 0.22, speed: -0.34 },
      { radius: 3.75, tiltX: Math.PI * 0.18, tiltY: -0.4, color: 0x18181b, opacity: 0.14, speed: 0.24 },
    ]

    const ringGroups: Array<{ group: THREE.Group; speed: number }> = []
    const disposables: Array<{ dispose: () => void }> = [
      outerGeo,
      outerMat,
      innerGeo,
      innerWireMat,
      coreSolidGeo,
      coreSolidMat,
    ]

    const satGeo = new THREE.SphereGeometry(0.085, 16, 16)
    disposables.push(satGeo)

    for (const cfg of ringConfigs) {
      const rGroup = new THREE.Group()
      rGroup.rotation.x = cfg.tiltX
      rGroup.rotation.y = cfg.tiltY

      const torusGeo = new THREE.TorusGeometry(cfg.radius, 0.012, 12, 96)
      const torusMat = new THREE.MeshBasicMaterial({
        color: cfg.color,
        transparent: true,
        opacity: cfg.opacity,
      })
      const torus = new THREE.Mesh(torusGeo, torusMat)
      rGroup.add(torus)

      // 2 Satellites on opposite sides of each orbital ring
      const satMat = new THREE.MeshStandardMaterial({
        color: cfg.color,
        roughness: 0.3,
        metalness: 0.2,
      })
      const satA = new THREE.Mesh(satGeo, satMat)
      satA.position.set(cfg.radius, 0, 0)
      const satB = new THREE.Mesh(satGeo, satMat)
      satB.position.set(-cfg.radius, 0, 0)
      rGroup.add(satA, satB)

      root.add(rGroup)
      ringGroups.push({ group: rGroup, speed: cfg.speed })
      disposables.push(torusGeo, torusMat, satMat)
    }

    // 4. Outer Constellation Nodes + Connections
    const nodeCount = 44
    const pts: THREE.Vector3[] = []
    const positions = new Float32Array(nodeCount * 3)
    const colors = new Float32Array(nodeCount * 3)
    const cSteel = new THREE.Color("#3B5B78")
    const cStone = new THREE.Color("#8C7A6B")
    const cInk = new THREE.Color("#18181B")

    for (let i = 0; i < nodeCount; i++) {
      const u = Math.random()
      const v = Math.random()
      const theta = u * 2.0 * Math.PI
      const phi = Math.acos(2.0 * v - 1.0)
      const r = 2.6 + Math.random() * 1.9
      const x = r * Math.sin(phi) * Math.cos(theta)
      const y = r * Math.sin(phi) * Math.sin(theta)
      const z = r * Math.cos(phi)
      positions[i * 3] = x
      positions[i * 3 + 1] = y
      positions[i * 3 + 2] = z
      pts.push(new THREE.Vector3(x, y, z))

      const c = i % 4 === 0 ? cInk : i % 2 === 0 ? cSteel : cStone
      colors[i * 3] = c.r
      colors[i * 3 + 1] = c.g
      colors[i * 3 + 2] = c.b
    }

    const ptGeo = new THREE.BufferGeometry()
    ptGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3))
    ptGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3))
    const ptMat = new THREE.PointsMaterial({
      size: 0.13,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      sizeAttenuation: true,
    })
    root.add(new THREE.Points(ptGeo, ptMat))

    const lineCoords: number[] = []
    for (let i = 0; i < nodeCount; i++) {
      for (let j = i + 1; j < nodeCount; j++) {
        if (pts[i].distanceTo(pts[j]) < 2.2) {
          lineCoords.push(
            pts[i].x,
            pts[i].y,
            pts[i].z,
            pts[j].x,
            pts[j].y,
            pts[j].z
          )
        }
      }
    }
    const lineGeo = new THREE.BufferGeometry()
    lineGeo.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(lineCoords, 3)
    )
    const lineMat = new THREE.LineBasicMaterial({
      color: 0x3b5b78,
      transparent: true,
      opacity: 0.16,
    })
    root.add(new THREE.LineSegments(lineGeo, lineMat))
    disposables.push(ptGeo, ptMat, lineGeo, lineMat)

    // Smooth pointer tracking
    let targetX = 0
    let targetY = 0
    const onMouseMove = (e: MouseEvent) => {
      targetY = (e.clientX / window.innerWidth - 0.5) * 0.65
      targetX = (e.clientY / window.innerHeight - 0.5) * 0.42
    }
    window.addEventListener("mousemove", onMouseMove, { passive: true })

    // Resize handling
    const onResize = () => {
      if (!container) return
      width = container.clientWidth || 720
      height = container.clientHeight || 520
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height)
    }
    const ro = new ResizeObserver(onResize)
    ro.observe(container)

    // Auto-pause offscreen
    let isVisible = true
    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry?.isIntersecting ?? true
      },
      { threshold: 0.05 }
    )
    io.observe(container)

    let rafId = 0
    const timer = new THREE.Timer()

    const animate = () => {
      rafId = window.requestAnimationFrame(animate)
      if (!isVisible) return

      const t = timer.getElapsed()
      root.rotation.y += (targetY + t * 0.08 - root.rotation.y) * 0.05
      root.rotation.x += (targetX - root.rotation.x) * 0.05
      root.position.y = 0.05 + Math.sin(t * 0.9) * 0.14

      outerMesh.rotation.y = t * 0.09
      innerWire.rotation.y = -t * 0.16
      innerWire.rotation.x = t * 0.08
      coreSolid.rotation.y = -t * 0.12

      for (const item of ringGroups) {
        item.group.rotation.z = t * item.speed
      }

      renderer.render(scene, camera)
    }
    rafId = window.requestAnimationFrame(animate)

    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener("mousemove", onMouseMove)
      ro.disconnect()
      io.disconnect()
      for (const d of disposables) d.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    />
  )
}

export default HeroThreeCanvas
