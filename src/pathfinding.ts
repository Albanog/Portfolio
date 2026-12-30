// Dungeon generation and pathfinding for the hero. Pure logic, no drawing.

export type Grid = { cols: number; rows: number; floor: Uint8Array; rooms: number[] }
export type Search = { order: number[]; path: number[] }

function neighbours(cell: number, cols: number, rows: number): number[] {
  const x = cell % cols
  const y = (cell - x) / cols
  const out: number[] = []
  if (x > 0) out.push(cell - 1)
  if (x < cols - 1) out.push(cell + 1)
  if (y > 0) out.push(cell - cols)
  if (y < rows - 1) out.push(cell + cols)
  return out
}

/** Dijkstra from `start` to `goal`. `cost` is the price of entering a cell; Infinity blocks it. */
export function dijkstra(
  cols: number,
  rows: number,
  start: number,
  goal: number,
  cost: (cell: number) => number,
): Search {
  const dist = new Float64Array(cols * rows).fill(Infinity)
  const prev = new Int32Array(cols * rows).fill(-1)
  const done = new Uint8Array(cols * rows)
  const heap: [number, number][] = [[0, start]]
  const order: number[] = []
  dist[start] = 0

  const push = (item: [number, number]) => {
    let i = heap.push(item) - 1
    while (i > 0) {
      const parent = (i - 1) >> 1
      if (heap[parent][0] <= heap[i][0]) break
      ;[heap[parent], heap[i]] = [heap[i], heap[parent]]
      i = parent
    }
  }
  const pop = (): [number, number] => {
    const top = heap[0]
    const last = heap.pop()!
    if (heap.length) {
      heap[0] = last
      let i = 0
      for (;;) {
        let small = i
        for (const child of [2 * i + 1, 2 * i + 2]) {
          if (child < heap.length && heap[child][0] < heap[small][0]) small = child
        }
        if (small === i) break
        ;[heap[small], heap[i]] = [heap[i], heap[small]]
        i = small
      }
    }
    return top
  }

  while (heap.length) {
    const [, cell] = pop()
    if (done[cell]) continue
    done[cell] = 1
    order.push(cell)
    if (cell === goal) break
    for (const next of neighbours(cell, cols, rows)) {
      const d = dist[cell] + cost(next)
      if (d < dist[next]) {
        dist[next] = d
        prev[next] = cell
        push([d, next])
      }
    }
  }

  if (!done[goal]) return { order, path: [] }
  const path = [goal]
  while (path[path.length - 1] !== start) path.push(prev[path[path.length - 1]])
  return { order, path: path.reverse() }
}

/** Carves rooms and corridors everywhere except where `blocked` says there is text. */
export function generate(cols: number, rows: number, blocked: (x: number, y: number) => boolean): Grid {
  const floor = new Uint8Array(cols * rows)
  const rooms: number[] = []
  const rand = (min: number, max: number) => min + Math.floor(Math.random() * (max - min + 1))
  const limit = Math.max(6, Math.round((cols * rows) / 110))

  for (let tries = 0; tries < 900 && rooms.length < limit; tries++) {
    const w = rand(4, 10)
    const h = rand(3, 6)
    if (cols < w + 2 || rows < h + 2) continue
    const x = rand(1, cols - w - 1)
    const y = rand(1, rows - h - 1)
    let free = true
    for (let j = y - 1; j <= y + h && free; j++)
      for (let i = x - 1; i <= x + w && free; i++) if (blocked(i, j) || floor[j * cols + i]) free = false
    if (!free) continue

    const centre = (y + (h >> 1)) * cols + x + (w >> 1)
    if (rooms.length) {
      // Join it to the closest room. Digging costs more than reusing a corridor.
      const far = (c: number) =>
        Math.abs((c % cols) - (centre % cols)) + Math.abs(Math.floor(c / cols) - Math.floor(centre / cols))
      const nearest = rooms.reduce((a, b) => (far(b) < far(a) ? b : a))
      const { path } = dijkstra(cols, rows, centre, nearest, (c) => {
        const cx = c % cols
        const cy = (c - cx) / cols
        if (cx < 1 || cy < 1 || cx > cols - 2 || cy > rows - 2 || blocked(cx, cy)) return Infinity
        return floor[c] ? 1 : 2
      })
      if (!path.length) continue
      for (const c of path) floor[c] = 1
    }
    for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) floor[j * cols + i] = 1
    rooms.push(centre)
  }
  return { cols, rows, floor, rooms }
}

/** Route through the dungeon. Hugging a wall costs more, so the bot prefers open floor. */
export function findRoute(grid: Grid, start: number, goal: number): Search {
  const { cols, rows, floor } = grid
  return dijkstra(cols, rows, start, goal, (c) => {
    if (!floor[c]) return Infinity
    return neighbours(c, cols, rows).every((n) => floor[n]) ? 1 : 1.5
  })
}

export function nearestFloor(grid: Grid, x: number, y: number): number {
  let best = -1
  let bestDistance = Infinity
  grid.floor.forEach((isFloor, c) => {
    if (!isFloor) return
    const d = ((c % grid.cols) - x) ** 2 + (Math.floor(c / grid.cols) - y) ** 2
    if (d < bestDistance) {
      bestDistance = d
      best = c
    }
  })
  return best
}
