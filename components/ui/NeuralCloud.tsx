'use client'
import { useEffect, useRef } from 'react'

type P = { x: number; y: number; z: number; c: string; s: number; r: number }

const COLORS = {
  gold: '#E0C06A',
  white: '#EDE9E0',
  green: '#7BC85A',
  greenDark: '#5A9E42',
  goldDark: '#C9A84C',
}

// Pseudo-aleatório determinístico, para o desenho ser igual em toda carga
function rng(seed: number) {
  return () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296
    return seed / 4294967296
  }
}

// Partes do cérebro como elipsoides: [cx, cy, cz, rx, ry, rz]
const LOBES: [number, number, number, number, number, number][] = [
  [0.0, 0.12, 0.46, 1.32, 0.86, 0.5],    // hemisfério esquerdo
  [0.0, 0.12, -0.46, 1.32, 0.86, 0.5],   // hemisfério direito
  [0.3, -0.38, 0.52, 0.72, 0.38, 0.38],  // lobo temporal esq.
  [0.3, -0.38, -0.52, 0.72, 0.38, 0.38], // lobo temporal dir.
  [-0.88, -0.5, 0.0, 0.46, 0.3, 0.62],   // cerebelo
  [-0.38, -0.92, 0.0, 0.16, 0.44, 0.17], // tronco
]

function lobeDist(x: number, y: number, z: number) {
  let best = Infinity
  for (const [cx, cy, cz, rx, ry, rz] of LOBES) {
    const d = Math.sqrt(((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 + ((z - cz) / rz) ** 2)
    if (d < best) best = d
  }
  return best
}

function buildBrain(n: number): P[] {
  const rand = rng(42)
  const pts: P[] = []
  let guard = 0
  while (pts.length < n && guard++ < n * 400) {
    const x = rand() * 2.9 - 1.45
    const y = rand() * 2.4 - 1.4
    const z = rand() * 2.1 - 1.05
    const d = lobeDist(x, y, z)
    // casca: só pontos perto da superfície (alguns poucos no miolo)
    const inShell = d > 0.86 && d < 1.0
    const inCore = d < 0.86 && rand() < 0.012
    if (!inShell && !inCore) continue
    // sulcos: linhas sinuosas sem partícula, como os giros do córtex
    if (y > -0.3) {
      const g = Math.sin(7 * x + 2.5 * z + 1.3 * y) * Math.cos(6 * y - 2 * x) + 0.45 * Math.sin(9 * z + 4 * x)
      if (Math.abs(g) < 0.18 && rand() < 0.9) continue
    }
    const roll = rand()
    let c = COLORS.white
    if (d > 0.95 && roll < 0.62) c = COLORS.gold
    else if (roll < 0.1) c = COLORS.green
    else if (roll < 0.16) c = COLORS.greenDark
    else if (roll < 0.19) c = COLORS.goldDark
    pts.push({ x, y: y + 0.12, z, c, s: 0.6 + rand() * 0.8, r: rand() * Math.PI * 2 })
  }
  return pts
}

function buildDrift(n: number) {
  const rand = rng(7)
  return Array.from({ length: n }, () => ({
    x: rand(),
    y: rand(),
    z: rand(), // 0 = longe, 1 = perto
    r: rand() * Math.PI * 2,
    vr: (rand() - 0.5) * 0.004,
    vy: 0.00006 + rand() * 0.00012,
    c: [COLORS.gold, COLORS.greenDark, COLORS.green, COLORS.white][Math.floor(rand() * 4)],
  }))
}

function tri(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, rot: number) {
  ctx.moveTo(x + Math.cos(rot) * size, y + Math.sin(rot) * size)
  ctx.lineTo(x + Math.cos(rot + 2.094) * size, y + Math.sin(rot + 2.094) * size)
  ctx.lineTo(x + Math.cos(rot + 4.189) * size, y + Math.sin(rot + 4.189) * size)
  ctx.closePath()
}

/** Nuvem de partículas em triângulos com forma de cérebro, girando devagar. */
export function NeuralCloud({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const small = window.innerWidth < 768
    const brain = buildBrain(small ? 1100 : 2200)
    let w = 0, h = 0, dpr = 1
    let raf = 0
    let t = 0
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 }

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      const rect = canvas.getBoundingClientRect()
      w = rect.width
      h = rect.height
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const onMove = (e: PointerEvent) => {
      mouse.tx = (e.clientX / window.innerWidth - 0.5) * 2
      mouse.ty = (e.clientY / window.innerHeight - 0.5) * 2
    }

    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      mouse.x += (mouse.tx - mouse.x) * 0.04
      mouse.y += (mouse.ty - mouse.y) * 0.04

      const cx = w * 0.5
      const cy = h * 0.5
      const scale = Math.min(w * 0.33, h * 0.42)
      const ay = -0.55 + Math.sin(t * 0.35) * 0.55 + mouse.x * 0.3
      const ax = 0.22 + Math.sin(t * 0.21) * 0.06 + mouse.y * 0.12
      const cosY = Math.cos(ay), sinY = Math.sin(ay)
      const cosX = Math.cos(ax), sinX = Math.sin(ax)
      const fov = 3.2

      // projeta e ordena por profundidade
      const proj = brain.map(p => {
        const x1 = p.x * cosY + p.z * sinY
        const z1 = -p.x * sinY + p.z * cosY
        const y1 = p.y * cosX - z1 * sinX
        const z2 = p.y * sinX + z1 * cosX
        const f = fov / (fov + z2)
        return { sx: cx + x1 * scale * f, sy: cy - y1 * scale * f, f, z: z2, p }
      })
      proj.sort((a, b) => b.z - a.z)

      ctx.lineWidth = 1
      for (const q of proj) {
        const near = (1.4 - q.z) / 2.8 // 0 longe → 1 perto
        ctx.globalAlpha = 0.25 + near * 0.75
        ctx.strokeStyle = q.p.c
        ctx.beginPath()
        tri(ctx, q.sx, q.sy, (2 + near * 3.2) * q.p.s * q.f, q.p.r + t * 0.6)
        ctx.stroke()
      }
      ctx.globalAlpha = 1

      if (!reduced) {
        t += 0.016
        raf = requestAnimationFrame(draw)
      }
    }

    const onResize = () => { resize(); if (reduced) draw() }
    resize()
    draw()
    window.addEventListener('resize', onResize)
    if (!reduced) window.addEventListener('pointermove', onMove)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('pointermove', onMove)
    }
  }, [])

  return <canvas ref={ref} className={className} aria-hidden="true" />
}

/** Triângulos em contorno flutuando no fundo, com profundidade. */
export function DriftField({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const items = buildDrift(window.innerWidth < 768 ? 22 : 44)
    let w = 0, h = 0, raf = 0

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const rect = canvas.getBoundingClientRect()
      w = rect.width
      h = rect.height
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      for (const it of items) {
        const size = 4 + it.z * it.z * 30
        ctx.globalAlpha = 0.12 + it.z * 0.45
        ctx.strokeStyle = it.c
        ctx.lineWidth = 0.8 + it.z * 2.2
        ctx.filter = it.z > 0.85 ? 'blur(2px)' : 'none'
        ctx.beginPath()
        tri(ctx, it.x * w, it.y * h, size, it.r)
        ctx.stroke()
        if (!reduced) {
          it.r += it.vr
          it.y -= it.vy * (0.5 + it.z)
          if (it.y < -0.05) it.y = 1.05
        }
      }
      ctx.filter = 'none'
      ctx.globalAlpha = 1
      if (!reduced) raf = requestAnimationFrame(draw)
    }

    const onResize = () => { resize(); if (reduced) draw() }
    resize()
    draw()
    window.addEventListener('resize', onResize)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return <canvas ref={ref} className={className} aria-hidden="true" />
}
