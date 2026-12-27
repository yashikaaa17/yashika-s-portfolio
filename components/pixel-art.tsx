import { cn } from '@/lib/utils'

const SHAPES = {
  star: ['..#..', '..#..', '#####', '.###.', '.#.#.'],
  sparkle: ['...#...', '...#...', '..###..', '#######', '..###..', '...#...', '...#...'],
  heart: ['.##.##.', '#######', '#######', '.#####.', '..###..', '...#...'],
  smile: ['.####.', '#....#', '#.#.##', '#....#', '#.##.#', '.####.'],
  trophy: ['#########', '#.#####.#', '#.#####.#', '.#.###.#.', '..#####..', '...###...', '....#....', '..#####..', '.#######.'],
  cursor: ['#......', '##.....', '###....', '####...', '#####..', '######.', '###....', '#.##...', '...##..'],
} as const

type PixelArtProps = {
  shape: keyof typeof SHAPES
  pixel?: number
  className?: string
}

export function PixelArt({ shape, pixel = 4, className }: PixelArtProps) {
  const rows = SHAPES[shape]
  const width = rows[0].length
  const height = rows.length

  return (
    <svg
      aria-hidden="true"
      width={width * pixel}
      height={height * pixel}
      viewBox={`0 0 ${width} ${height}`}
      shapeRendering="crispEdges"
      className={cn('fill-current', className)}
    >
      {rows.flatMap((row, y) =>
        row.split('').map((cell, x) => (cell === '#' ? <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} /> : null)),
      )}
    </svg>
  )
}
