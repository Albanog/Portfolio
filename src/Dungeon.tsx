import { useEffect, useRef, type RefObject } from 'react'
import { findRoute, generate, nearestFloor, type Grid, type Search } from './pathfinding'

const COLORS = { floor: '#3a3048', edge: '#292133', seen: '#6b559c', path: '#ff7a59', bot: '#f5eef4' }
const REST_MS = 1500

/** Animated map behind the hero. It never draws under the element in `avoid`. */
export default function Dungeon({ avoid }: { avoid: RefObject<HTMLElement | null> }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current!
    const host = canvas.parentElement!
    const ctx = canvas.getContext('2d')!
    const base = document.createElement('canvas')
    const seen = document.createElement('canvas')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')

    let size = 14
    let grid: Grid | null = null
    let route: Search = { order: [], path: [] }
    let bot = 0
    let shown = 0
    let step = 0
    let restUntil = 0
    let frame = 0
    let visible = true
    let last = 0

    const px = (c: number) => (c % grid!.cols) * size
    const py = (c: number) => Math.floor(c / grid!.cols) * size

    function layer(target: HTMLCanvasElement) {
      target.width = canvas.width
      target.height = canvas.height
      const c = target.getContext('2d')!
      const scale = canvas.width / host.clientWidth
      c.setTransform(scale, 0, 0, scale, 0, 0)
      return c
    }

    function goTo(goal: number) {
      if (!grid || goal < 0) return
      route = findRoute(grid, bot, goal)
      shown = 0
      step = 0
      restUntil = 0
      layer(seen)
      if (reduced.matches) {
        reveal(route.order.length)
        draw()
      }
    }

    function wander() {
      if (!grid || grid.rooms.length < 2) return
      const options = grid.rooms.filter((r) => r !== bot)
      goTo(options[Math.floor(Math.random() * options.length)])
    }

    function build() {
      const width = host.clientWidth
      const height = host.clientHeight
      if (!width || !height) return
      size = width < 700 ? 11 : 14
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * ratio)
      canvas.height = Math.round(height * ratio)

      const origin = host.getBoundingClientRect()
      const keepOut = [...host.querySelectorAll('[data-keepout]'), avoid.current]
        .filter((el): el is Element => el !== null)
        .map((el) => el.getBoundingClientRect())
      const pad = size * 1.5
      grid = generate(Math.floor(width / size), Math.floor(height / size), (x, y) => {
        const cx = origin.left + (x + 0.5) * size
        const cy = origin.top + (y + 0.5) * size
        return keepOut.some(
          (r) => cx > r.left - pad && cx < r.right + pad && cy > r.top - pad && cy < r.bottom + pad,
        )
      })

      const c = layer(base)
      grid.floor.forEach((isFloor, cell) => {
        if (!isFloor) return
        c.fillStyle = COLORS.floor
        c.fillRect(px(cell), py(cell), size, size)
        if (!grid!.floor[cell - grid!.cols]) {
          c.fillStyle = COLORS.edge
          c.fillRect(px(cell), py(cell), size, size * 0.4)
        }
      })
      bot = grid.rooms[0] ?? 0
      layer(seen)
      wander()
      if (!grid.rooms.length) draw()
    }

    function reveal(count: number) {
      const c = seen.getContext('2d')!
      const end = Math.min(shown + count, route.order.length)
      for (; shown < end; shown++) {
        const cell = route.order[shown]
        c.globalAlpha = 0.35 + 0.65 * (shown / route.order.length)
        c.fillStyle = COLORS.seen
        c.fillRect(px(cell) + 1, py(cell) + 1, size - 2, size - 2)
      }
    }

    function draw() {
      const scale = canvas.width / host.clientWidth
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.drawImage(base, 0, 0)
      ctx.drawImage(seen, 0, 0)
      ctx.setTransform(scale, 0, 0, scale, 0, 0)
      if (!grid?.rooms.length) return
      const { path, order } = route
      const goal = path[path.length - 1]
      if (path.length) {
        ctx.strokeStyle = COLORS.path
        ctx.lineWidth = 2
        ctx.strokeRect(px(goal) - 2, py(goal) - 2, size + 4, size + 4)
      }
      if (shown >= order.length && path.length > 1) {
        ctx.lineWidth = size * 0.3
        ctx.lineJoin = 'round'
        ctx.beginPath()
        path.forEach((c, i) => ctx[i ? 'lineTo' : 'moveTo'](px(c) + size / 2, py(c) + size / 2))
        ctx.stroke()
      }
      ctx.fillStyle = COLORS.bot
      ctx.fillRect(px(bot) - 1, py(bot) - 1, size + 2, size + 2)
    }

    function tick(now: number) {
      frame = requestAnimationFrame(tick)
      if (now - last < 30) return
      last = now
      if (shown < route.order.length) {
        reveal(Math.max(6, Math.ceil(route.order.length / 45)))
      } else if (step < route.path.length - 1) {
        step++
        bot = route.path[step]
      } else if (!restUntil) {
        restUntil = now + REST_MS
      } else if (now > restUntil) {
        wander()
      }
      draw()
    }

    function sync() {
      cancelAnimationFrame(frame)
      if (visible && !reduced.matches) frame = requestAnimationFrame(tick)
    }

    function onClick(event: MouseEvent) {
      if (!grid || (event.target as Element).closest('a, button')) return
      const box = canvas.getBoundingClientRect()
      goTo(nearestFloor(grid, (event.clientX - box.left) / size - 0.5, (event.clientY - box.top) / size - 0.5))
    }

    // Also fires on start, and when a language change resizes the text.
    const resize = new ResizeObserver(build)
    resize.observe(host)
    if (avoid.current) resize.observe(avoid.current)
    const viewport = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    })
    viewport.observe(host)
    reduced.addEventListener('change', sync)
    host.addEventListener('click', onClick)

    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      viewport.disconnect()
      reduced.removeEventListener('change', sync)
      host.removeEventListener('click', onClick)
    }
  }, [avoid])

  return <canvas ref={ref} aria-hidden="true" />
}
