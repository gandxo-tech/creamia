import { motion, useReducedMotion } from 'motion/react'
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router'

import { heroOrder, home, products, type Product } from '../content'
import { CurvedText, Hill } from './Brand'
import { Jar } from './Cards'

const WIDE: Record<number, Slot> = {
  [-2]: { cx: -260, cy: 300, h: 360, rot: 22, o: 0, z: 1 },
  [-1]: { cx: 112, cy: 382, h: 385, rot: 18, o: 1, z: 2 },
  0: { cx: 566, cy: 474, h: 470, rot: 9, o: 1, z: 4 },
  1: { cx: 1111, cy: 546, h: 440, rot: -7, o: 1, z: 3 },
  2: { cx: 1404, cy: 626, h: 270, rot: 13, o: 1, z: 2 },
  3: { cx: 1700, cy: 700, h: 220, rot: 16, o: 0, z: 1 },
}

type Slot = { cx: number; cy: number; h: number; rot: number; o: number; z: number }

const NARROW: Record<number, Slot> = {
  [-2]: { cx: -200, cy: 420, h: 220, rot: 18, o: 0, z: 1 },
  [-1]: { cx: 10, cy: 380, h: 240, rot: 14, o: 1, z: 2 },
  0: { cx: 192, cy: 420, h: 370, rot: 6, o: 1, z: 4 },
  1: { cx: 378, cy: 455, h: 240, rot: -8, o: 1, z: 3 },
  2: { cx: 560, cy: 560, h: 200, rot: 12, o: 0, z: 2 },
  3: { cx: 700, cy: 600, h: 180, rot: 14, o: 0, z: 1 },
}

const jars = heroOrder.map((s) => products.find((p) => p.slug === s)).filter((p): p is Product => !!p)

export function HeroCarousel({ onScroll }: { onScroll: () => void }) {
  return <section>Hero Carousel</section>
}
