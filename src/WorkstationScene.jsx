import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'

const editorLines = [
  [['import ', '#c4a8ff'], ['{ createApp }', '#e5e5f2'], [' from ', '#c4a8ff'], ["'./app'", '#9be0bd']],
  [],
  [['const ', '#c4a8ff'], ['app', '#e5e5f2'], [' = ', '#a3b0ca'], ['createApp', '#8fd9ff'], ['()', '#e5e5f2']],
  [],
  [['app', '#e5e5f2'], ['.on', '#8fd9ff'], ['(', '#e5e5f2'], ["'ready'", '#9be0bd'], [', () ', '#e5e5f2'], ['=> ', '#c4a8ff'], ['{', '#e5e5f2']],
  [['  app', '#e5e5f2'], ['.start', '#8fd9ff'], ['()', '#e5e5f2']],
  [['})', '#e5e5f2']],
]

function editorTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 760
  canvas.height = 460
  const pen = canvas.getContext('2d')
  pen.fillStyle = '#15182b'
  pen.fillRect(0, 0, 760, 460)
  pen.fillStyle = '#22263e'
  pen.fillRect(0, 0, 760, 52)
  pen.fillStyle = '#191d32'
  pen.fillRect(0, 52, 157, 408)
  pen.fillStyle = '#252a43'
  pen.fillRect(157, 52, 2, 408)

  for (const [index, color] of ['#c29aff', '#7fa5e9', '#73bfa6'].entries()) {
    pen.beginPath()
    pen.fillStyle = color
    pen.arc(22 + index * 18, 26, 4.5, 0, Math.PI * 2)
    pen.fill()
  }
  pen.font = '600 17px monospace'
  pen.fillStyle = '#e0dcfa'
  pen.fillText('index.ts', 169, 33)
  pen.font = '15px monospace'
  for (const [index, label] of ['src', '  app.ts', '  index.ts', '  routes.ts', '  types.ts'].entries()) {
    const y = 86 + index * 33
    if (index === 2) {
      pen.fillStyle = '#292e4d'
      pen.fillRect(0, y - 20, 156, 32)
    }
    pen.fillStyle = index === 2 ? '#dfd3fa' : '#8f97bb'
    pen.fillText(label, 15, y)
  }

  pen.font = '20px monospace'
  for (const [index, tokens] of editorLines.entries()) {
    const y = 101 + index * 36
    pen.fillStyle = '#70799b'
    pen.fillText(String(index + 1), 177, y)
    let x = 213
    for (const [text, color] of tokens) {
      pen.fillStyle = color
      pen.fillText(text, x, y)
      x += pen.measureText(text).width
    }
  }
  pen.fillStyle = '#2c2850'
  pen.fillRect(0, 426, 760, 34)
  pen.fillStyle = '#cfcaee'
  pen.font = '15px monospace'
  pen.fillText('TypeScript', 641, 448)

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 4
  return texture
}

function addBox(parent, material, dimensions, position, radius = 0.04) {
  const box = new THREE.Mesh(new RoundedBoxGeometry(...dimensions, 2, radius), material)
  box.position.set(...position)
  parent.add(box)
}

function addKeyboard(laptop, material) {
  const modifiers = [1.3, 1.45, 1.65, 1.75]
  const rows = [
    Array(14).fill(1),
    [modifiers[0], ...Array(12).fill(1), modifiers[0]],
    [modifiers[1], ...Array(11).fill(1), modifiers[2]],
    [modifiers[3], ...Array(10).fill(1), modifiers[3]],
    [1.2, 1.2, 1.2, 5.5, 1.2, 1.2, 1.2],
  ]
  const keyboard = new THREE.InstancedMesh(
    new RoundedBoxGeometry(1, 0.035, 0.15, 1, 0.014),
    material,
    rows.reduce((total, row) => total + row.length, 0),
  )
  const key = new THREE.Object3D()
  let keyIndex = 0
  for (const [rowIndex, row] of rows.entries()) {
    const rowWidth = row.reduce((total, width) => total + width, 0)
    const unit = 3.2 / rowWidth
    let x = -1.6
    for (const width of row) {
      const keyWidth = width * unit
      key.position.set(x + keyWidth / 2, 0.145, -0.8 + rowIndex * 0.19)
      key.scale.set(keyWidth - 0.028, 1, 1)
      key.updateMatrix()
      keyboard.setMatrixAt(keyIndex, key.matrix)
      keyIndex += 1
      x += keyWidth
    }
  }
  laptop.add(keyboard)
}

function makeWorkstation() {
  const workstation = new THREE.Group()
  const casing = new THREE.MeshStandardMaterial({ color: 0x777199, metalness: 0.37, roughness: 0.35 })
  const bevel = new THREE.MeshStandardMaterial({ color: 0x554b78, metalness: 0.48, roughness: 0.4 })
  const panel = new THREE.MeshStandardMaterial({ color: 0x27243b, metalness: 0.18, roughness: 0.55 })
  const keys = new THREE.MeshStandardMaterial({ color: 0x272840, roughness: 0.65 })
  const tray = new THREE.MeshStandardMaterial({ color: 0x747295, metalness: 0.35, roughness: 0.55 })
  const plinth = new THREE.MeshStandardMaterial({ color: 0x262139, metalness: 0.12, roughness: 0.74 })
  const baseTrim = new THREE.MeshStandardMaterial({ color: 0x3f3456, metalness: 0.25, roughness: 0.53 })
  const indicator = new THREE.MeshBasicMaterial({ color: 0xd9bbff, toneMapped: false })

  addBox(workstation, plinth, [4.66, 0.11, 3.13], [0, -0.12, 0.02], 0.055)
  addBox(workstation, baseTrim, [4.67, 0.025, 3.14], [0, -0.075, 0.02], 0.012)
  addBox(workstation, bevel, [3.87, 0.09, 2.48], [0, 0.013, 0.02])
  addBox(workstation, casing, [3.87, 0.09, 2.48], [0, 0.08, 0.02])
  addBox(workstation, tray, [1.26, 0.014, 0.57], [0, 0.127, 0.76], 0.007)
  addBox(workstation, panel, [3.41, 0.025, 1.02], [0, 0.13, -0.42], 0.012)
  addBox(workstation, indicator, [0.14, 0.012, 0.012], [1.54, 0.051, 1.263], 0.005)
  addKeyboard(workstation, keys)

  const screen = new THREE.Group()
  screen.position.set(0, 0.142, -1.145)
  screen.rotation.x = -0.16
  workstation.add(screen)
  addBox(screen, casing, [3.86, 2.39, 0.13], [0, 1.16, 0], 0.064)
  addBox(screen, panel, [3.66, 2.21, 0.028], [0, 1.16, 0.073], 0.013)
  const texture = editorTexture()
  const editor = new THREE.Mesh(
    new THREE.PlaneGeometry(3.48, 2.055),
    new THREE.MeshBasicMaterial({ map: texture, toneMapped: false }),
  )
  editor.position.set(0, 1.16, 0.092)
  screen.add(editor)
  addBox(workstation, bevel, [3.12, 0.11, 0.19], [0, 0.145, -1.126], 0.053)
  return workstation
}

export default function WorkstationScene({ still }) {
  const hostRef = useRef(null)
  useEffect(() => {
    const host = hostRef.current
    const canvas = document.createElement('canvas')
    let renderer
    try {
      const context = canvas.getContext('webgl2', { alpha: true, antialias: true })
      if (!context) return
      renderer = new THREE.WebGLRenderer({ canvas, context, alpha: true, antialias: true })
    } catch {
      return
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75))
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.15

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 30)
    camera.position.set(4.3, 3.65, 7.7)
    camera.lookAt(0, 0.82, 0)

    const workstation = makeWorkstation()
    scene.add(workstation, new THREE.HemisphereLight(0xe0e3ff, 0x282039, 2))
    for (const [color, strength, position] of [
      [0xece2ff, 3.2, [1, 7, 5]],
      [0x828dff, 1.75, [-4, 3, 0]],
      [0xa376e8, 2.5, [0, 3, -5]],
    ]) {
      const light = new THREE.DirectionalLight(color, strength)
      light.position.set(...position)
      scene.add(light)
    }
    host.append(canvas)

    let frame
    let visible = false
    let contextAvailable = true
    let pointerX = 0
    let pointerY = 0
    const render = () => renderer.render(scene, camera)

    function resize() {
      if (!contextAvailable || !host.clientWidth || !host.clientHeight) return
      renderer.setSize(host.clientWidth, host.clientHeight)
      camera.aspect = host.clientWidth / host.clientHeight
      camera.zoom = Math.min(1, camera.aspect / 1.46)
      camera.updateProjectionMatrix()
      render()
      host.classList.add('is-ready')
    }

    function animate(time) {
      const idle = Math.sin(time / 2600) * 0.085
      workstation.rotation.y += (idle + pointerX * 0.23 - workstation.rotation.y) * 0.05
      workstation.rotation.x += (pointerY * 0.11 - workstation.rotation.x) * 0.05
      render()
      frame = requestAnimationFrame(animate)
    }

    function syncAnimation() {
      cancelAnimationFrame(frame)
      if (visible && contextAvailable && !still && !document.hidden) frame = requestAnimationFrame(animate)
    }

    function point(event) {
      if (event.pointerType !== 'mouse') return
      const rect = host.getBoundingClientRect()
      pointerX = ((event.clientX - rect.left) / rect.width - 0.5) * 2
      pointerY = ((event.clientY - rect.top) / rect.height - 0.5) * 2
    }

    function resetPointer() {
      pointerX = 0
      pointerY = 0
    }

    function loseContext(event) {
      event.preventDefault()
      contextAvailable = false
      host.classList.remove('is-ready')
      syncAnimation()
    }

    function restoreContext() {
      contextAvailable = true
      resize()
      syncAnimation()
    }

    const sizeObserver = new ResizeObserver(resize)
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      syncAnimation()
    })
    sizeObserver.observe(host)
    visibilityObserver.observe(host)
    document.addEventListener('visibilitychange', syncAnimation)
    canvas.addEventListener('webglcontextlost', loseContext)
    canvas.addEventListener('webglcontextrestored', restoreContext)
    if (!still) {
      host.addEventListener('pointermove', point)
      host.addEventListener('pointerleave', resetPointer)
    }
    resize()

    return () => {
      cancelAnimationFrame(frame)
      sizeObserver.disconnect()
      visibilityObserver.disconnect()
      document.removeEventListener('visibilitychange', syncAnimation)
      canvas.removeEventListener('webglcontextlost', loseContext)
      canvas.removeEventListener('webglcontextrestored', restoreContext)
      host.removeEventListener('pointermove', point)
      host.removeEventListener('pointerleave', resetPointer)
      const materials = new Set()
      workstation.traverse((node) => {
        if (node.geometry) node.geometry.dispose()
        if (node.material) materials.add(node.material)
        if (node.isInstancedMesh) node.dispose()
      })
      for (const material of materials) {
        material.map?.dispose()
        material.dispose()
      }
      renderer.dispose()
      renderer.forceContextLoss()
      host.classList.remove('is-ready')
      canvas.remove()
    }
  }, [still])

  return <div className="workstation-canvas" ref={hostRef} />
}
