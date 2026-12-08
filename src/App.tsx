import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, Sparkles, RotateCcw, X } from 'lucide-react'

type BuildStage = 1 | 2 | 3

interface PortfolioTile {
  id: string
  title: string
  category: string
  year: string
  col: number // 0..5
  row: number // 0..3
  aspect: string
  art: () => React.ReactNode
}

const STAGES: { stage: BuildStage; label: string }[] = [
  { stage: 1, label: '3D 透视网格' },
  { stage: 2, label: '潮流作品墙' },
  { stage: 3, label: '动态扩散' },
]

const TILES: PortfolioTile[] = [
  // Col 0
  {
    id: 'plush-toy',
    title: 'Kumo Plush Identity',
    category: 'Brand & 3D',
    year: '2026',
    col: 0,
    row: 0,
    aspect: 'h-32',
    art: () => (
      <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#3B182C] via-[#54223E] to-[#1D0B16] p-3">
        <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-[#64C4C3]/35 blur-xl" />
        <svg viewBox="0 0 120 80" className="h-full w-full">
          <circle cx="62" cy="40" r="24" fill="#6EC6C5" />
          <circle cx="48" cy="26" r="9" fill="#6EC6C5" />
          <circle cx="76" cy="26" r="9" fill="#6EC6C5" />
          <circle cx="55" cy="39" r="3" fill="#1A1216" />
          <circle cx="69" cy="39" r="3" fill="#1A1216" />
          <ellipse cx="62" cy="46" rx="6" ry="4" fill="#FDE68A" />
        </svg>
      </div>
    ),
  },
  {
    id: 'purple-mascot',
    title: 'Boba OS Character',
    category: '3D Mascot',
    year: '2026',
    col: 0,
    row: 1,
    aspect: 'h-40',
    art: () => (
      <div
        className="relative flex h-full w-full items-center justify-center overflow-hidden"
        style={{
          backgroundImage: 'repeating-conic-gradient(#7C3AED 0% 25%, #A78BFA 0% 50%)',
          backgroundSize: '26px 26px',
        }}
      >
        <div className="relative flex h-24 w-28 items-center justify-center rounded-[44%] bg-gradient-to-br from-[#E9D5FF] via-[#A855F7] to-[#6B21A8] shadow-[inset_-6px_-8px_18px_rgba(30,0,70,0.45),0_12px_20px_rgba(30,0,70,0.3)]">
          <div className="flex gap-3">
            <span className="h-3.5 w-2.5 rounded-full bg-[#181026]" />
            <span className="h-3.5 w-2.5 rounded-full bg-[#181026]" />
          </div>
          <div className="absolute left-4 top-3 h-4 w-8 -rotate-12 rounded-full bg-white/45 blur-[2px]" />
        </div>
      </div>
    ),
  },
  {
    id: 'sticky-yellow',
    title: 'Sprint Sticky Board',
    category: 'Product UI',
    year: '2026',
    col: 0,
    row: 2,
    aspect: 'h-36',
    art: () => (
      <div className="flex h-full w-full flex-col justify-between bg-[#FDE047] p-3.5 text-[#18181B]">
        <div className="flex items-center justify-between text-[9px] font-semibold tracking-tight opacity-70">
          <span>This differently</span>
          <span>03 / 09</span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-lg bg-white/90 p-2 text-[9px] font-medium shadow-xs">
            <div className="mb-1 h-1.5 w-8 rounded-full bg-amber-300" />
            Ship faster with shared taste
          </div>
          <div className="rounded-lg bg-white/90 p-2 text-[9px] font-medium shadow-xs">
            <div className="mb-1 h-1.5 w-6 rounded-full bg-emerald-300" />
            Live spatial critique
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 'cobalt-scanline',
    title: 'Kinetic Wave Poster',
    category: 'Motion System',
    year: '2026',
    col: 0,
    row: 3,
    aspect: 'h-40',
    art: () => (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#EEF2FF] p-3">
        <div
          className="absolute inset-0 opacity-90"
          style={{
            backgroundImage:
              'repeating-linear-gradient(90deg, #2563EB 0px, #2563EB 3px, transparent 3px, transparent 6px)',
            maskImage: 'radial-gradient(ellipse 68% 72% at 50% 50%, black 45%, transparent 100%)',
          }}
        />
        <span className="relative rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-semibold text-[#1E3A8A] shadow-xs">
          ❚❚ Pause motion
        </span>
      </div>
    ),
  },

  // Col 1
  {
    id: 'monolith-stripe',
    title: 'Atelier Stone Frame',
    category: 'Architecture',
    year: '2025',
    col: 1,
    row: 0,
    aspect: 'h-24',
    art: () => (
      <div className="flex h-full w-full items-center justify-center bg-[#3A3935] px-4">
        <div className="h-full w-5 bg-gradient-to-b from-[#E7E5E4] via-[#A8A29E] to-[#D6D3D1]" />
      </div>
    ),
  },
  {
    id: 'turing-pattern',
    title: 'Coral Reaction Study',
    category: 'Generative Shader',
    year: '2026',
    col: 1,
    row: 1,
    aspect: 'h-36',
    art: () => (
      <div className="relative h-full w-full overflow-hidden bg-[#C7E6EE]">
        <svg viewBox="0 0 180 140" className="h-full w-full">
          <g fill="none" stroke="#1E3A4C" strokeWidth="5.5" strokeLinecap="round">
            <path d="M12 22 C28 10, 38 34, 56 22 C74 10, 82 36, 102 24 C122 12, 134 38, 162 20" />
            <path d="M18 48 C34 62, 46 36, 68 50 C88 64, 100 38, 124 52 C142 64, 154 44, 170 54" />
            <path d="M10 78 C32 66, 44 92, 66 76 C86 62, 102 94, 126 78 C144 66, 156 88, 172 78" />
            <path d="M20 106 C38 118, 52 94, 74 108 C94 120, 108 94, 130 108 C148 118, 158 100, 170 112" />
            <path d="M40 16 L40 42 M92 40 L92 68 M142 66 L142 96 M56 88 L56 124" />
          </g>
        </svg>
      </div>
    ),
  },
  {
    id: 'wellness-editorial',
    title: 'Nori Daily Tonic',
    category: 'Brand Editorial',
    year: '2026',
    col: 1,
    row: 2,
    aspect: 'h-44',
    art: () => (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-b from-[#DCE9E1] to-[#C2D8CC] p-3.5">
        <div className="text-[9px] font-semibold uppercase tracking-[0.14em] text-[#2F4F3E]">
          DAILY RITUAL
        </div>
        <div className="mx-auto flex items-end gap-2">
          <div className="h-24 w-10 rounded-t-xl rounded-b-md bg-gradient-to-b from-[#1E6B47] to-[#11422B] p-1.5 text-[7px] font-bold text-[#D9F99D] shadow-md">
            <div className="mt-6 text-center">NORI</div>
          </div>
          <div className="h-16 w-12 rounded-xl bg-[#EA580C] p-1.5 text-[8px] font-semibold text-white shadow-md">
            01
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 'stripe-numeral',
    title: 'Numeral 03 Kinetic',
    category: 'Type Design',
    year: '2026',
    col: 1,
    row: 3,
    aspect: 'h-32',
    art: () => (
      <div className="flex h-full w-full items-center justify-center bg-[#FAFAFA] p-3">
        <div
          className="text-[84px] font-black leading-none tracking-tighter text-transparent"
          style={{
            backgroundImage:
              'repeating-linear-gradient(0deg, #18181B 0px, #18181B 2px, transparent 2px, transparent 5px)',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
          }}
        >
          03
        </div>
      </div>
    ),
  },

  // Col 2
  {
    id: 'prism-ring',
    title: 'Chromatic Glass Ring',
    category: 'WebGL Shader',
    year: '2026',
    col: 2,
    row: 0,
    aspect: 'h-28',
    art: () => (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#09090B]">
        <div className="h-24 w-40 -rotate-12 bg-gradient-to-r from-[#22D3EE] via-[#F472B6] to-[#A3E635] opacity-85 blur-md" />
        <div className="absolute h-16 w-16 rounded-2xl border-[6px] border-white/95 shadow-[0_0_24px_rgba(255,255,255,0.45)]" />
      </div>
    ),
  },
  {
    id: 'studio-lookbook',
    title: 'Oatmeal Studio Film',
    category: 'Art Direction',
    year: '2026',
    col: 2,
    row: 1,
    aspect: 'h-36',
    art: () => (
      <div className="relative flex h-full w-full flex-col justify-between bg-[#ECE8DF] p-3.5 text-[#1C1917]">
        <div className="flex justify-between text-[8px] font-mono uppercase tracking-[0.12em] opacity-60">
          <span>CAMPAIGN 07</span>
          <span>PARIS</span>
        </div>
        <div className="my-auto flex items-center justify-center">
          <div className="h-20 w-20 rounded-full bg-gradient-to-tr from-[#D6C7B2] via-[#F5EFE6] to-[#B8A286] shadow-inner" />
        </div>
        <div className="text-[10px] font-semibold tracking-tight">Tactile Cashmere</div>
      </div>
    ),
  },
  {
    id: 'editorial-sport',
    title: 'Kinetic Issue 09',
    category: 'Editorial Poster',
    year: '2026',
    col: 2,
    row: 2,
    aspect: 'h-40',
    art: () => (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#F7F6F2] p-3 text-[#111111]">
        <div className="font-serif text-[20px] leading-[0.9] tracking-tight">
          KINETIC
          <br />
          ARCHIVE
        </div>
        <div className="absolute right-3 top-10 flex h-20 w-16 items-center justify-center rounded-xl bg-[#DC2626] text-[28px] font-black italic text-white shadow-md">
          7
        </div>
        <div className="text-[9px] font-mono uppercase tracking-[0.12em] text-neutral-500 transition-opacity group-hover:opacity-0">
          EDITION 2026
        </div>
      </div>
    ),
  },
  {
    id: 'material-swatch',
    title: 'Material Palette 04',
    category: 'Industrial System',
    year: '2025',
    col: 2,
    row: 3,
    aspect: 'h-32',
    art: () => (
      <div className="flex h-full w-full items-end justify-center gap-1.5 bg-[#F2F1ED] p-3.5">
        {['#18181B', '#52525B', '#A1A1AA', '#D6D3D1', '#F5F5F4'].map((c, idx) => (
          <div
            key={c}
            className="w-5 rounded-t-md shadow-xs"
            style={{ backgroundColor: c, height: `${55 + idx * 8}%` }}
          />
        ))}
      </div>
    ),
  },

  // Col 3
  {
    id: 'chrome-monogram',
    title: 'M-Series Metal Mark',
    category: 'Identity & 3D',
    year: '2026',
    col: 3,
    row: 0,
    aspect: 'h-40',
    art: () => (
      <div className="flex h-full w-full items-center justify-center bg-[#EFEFED] p-4">
        <svg viewBox="0 0 120 90" className="h-24 w-28 drop-shadow-[0_10px_14px_rgba(0,0,0,0.18)]">
          <defs>
            <linearGradient id="metalM" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#E4E4E7" />
              <stop offset="45%" stopColor="#52525B" />
              <stop offset="100%" stopColor="#18181B" />
            </linearGradient>
          </defs>
          <path d="M12 18 H108 V30 H96 V76 H80 V30 H64 V76 H48 V30 H32 V76 H16 V30 H12 Z" fill="url(#metalM)" />
          <path d="M18 72 L104 20" stroke="#EFEFED" strokeWidth="7" />
        </svg>
      </div>
    ),
  },
  {
    id: 'optical-lines',
    title: 'Moire Frequency',
    category: 'Visual System',
    year: '2025',
    col: 3,
    row: 1,
    aspect: 'h-24',
    art: () => (
      <div
        className="h-full w-full bg-[#ECEAE4]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, #27272A 0px, #27272A 2px, transparent 2px, transparent 5px)',
        }}
      />
    ),
  },
  {
    id: 'mobile-hand',
    title: 'Pocket Vault App',
    category: 'iOS Product',
    year: '2026',
    col: 3,
    row: 2,
    aspect: 'h-32',
    art: () => (
      <div className="flex h-full w-full items-center justify-center bg-[#B5ADA1] p-3">
        <div className="flex h-24 w-16 flex-col justify-between rounded-xl border-2 border-[#18181B] bg-[#1F1F23] p-2 text-white shadow-lg">
          <div className="mx-auto h-1 w-5 rounded-full bg-white/30" />
          <div className="space-y-1">
            <div className="h-1.5 w-8 rounded-full bg-emerald-400" />
            <div className="h-1.5 w-10 rounded-full bg-white/30" />
          </div>
          <div className="h-3 w-full rounded-md bg-white/15" />
        </div>
      </div>
    ),
  },
  {
    id: 'gold-phone',
    title: 'Solaris Hardware',
    category: 'Industrial 3D',
    year: '2026',
    col: 3,
    row: 3,
    aspect: 'h-40',
    art: () => (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0E0E10] p-3">
        <div className="relative h-32 w-22 -rotate-12 overflow-hidden rounded-2xl border border-white/20 bg-[#17171A] p-2 shadow-2xl">
          <div className="h-full w-full rounded-xl bg-gradient-to-br from-[#FEF08A] via-[#D97706] to-[#451A03]" />
        </div>
      </div>
    ),
  },

  // Col 4
  {
    id: 'gold-coins',
    title: 'Mint Reserve Token',
    category: '3D Metal',
    year: '2026',
    col: 4,
    row: 0,
    aspect: 'h-28',
    art: () => (
      <div className="relative flex h-full w-full items-center justify-center bg-[#FAF9F5]">
        <div className="flex -space-x-3">
          <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#B45309]/40 bg-gradient-to-br from-[#FDE68A] via-[#D97706] to-[#92400E] text-sm font-black text-[#FFFBEB] shadow-md">
            $
          </div>
          <div className="mt-4 flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#B45309]/40 bg-gradient-to-tr from-[#FEF3C7] via-[#F59E0B] to-[#78350F] text-xs font-black text-[#FFFBEB] shadow-md">
            ✦
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 'ribbed-obsidian',
    title: 'Obsidian Rib Panel',
    category: 'Material Shader',
    year: '2026',
    col: 4,
    row: 1,
    aspect: 'h-32',
    art: () => (
      <div
        className="h-full w-full bg-[#18181B]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(90deg, #27272A 0px, #52525B 4px, #111113 8px, #111113 14px)',
        }}
      />
    ),
  },
  {
    id: 'fluted-column',
    title: 'Stoa Isometric Pillar',
    category: 'Architectural 3D',
    year: '2026',
    col: 4,
    row: 2,
    aspect: 'h-40',
    art: () => (
      <div className="relative flex h-full w-full items-center justify-center bg-[#FFFFFF]">
        <svg viewBox="0 0 120 130" className="h-32 w-28">
          <polygon points="56,112 96,94 114,104 74,122" fill="#D4D4D8" />
          <rect x="44" y="24" width="32" height="82" rx="2" fill="#F4F4F5" stroke="#A1A1AA" strokeWidth="1.2" />
          <line x1="52" y1="24" x2="52" y2="106" stroke="#D4D4D8" strokeWidth="2" />
          <line x1="60" y1="24" x2="60" y2="106" stroke="#D4D4D8" strokeWidth="2" />
          <line x1="68" y1="24" x2="68" y2="106" stroke="#D4D4D8" strokeWidth="2" />
          <rect x="36" y="16" width="48" height="10" rx="2" fill="#E4E4E7" stroke="#A1A1AA" strokeWidth="1.2" />
          <rect x="38" y="104" width="44" height="10" rx="2" fill="#E4E4E7" stroke="#A1A1AA" strokeWidth="1.2" />
        </svg>
      </div>
    ),
  },
  {
    id: 'stoa-hardware',
    title: 'Stoa Hardware Market',
    category: 'Brutalist Web',
    year: '2026',
    col: 4,
    row: 3,
    aspect: 'h-36',
    art: () => (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#27272A] p-3.5 text-white">
        <div className="text-center text-[10px] font-bold tracking-[0.18em] uppercase text-white/90">
          STOA
          <br />
          HARDWARE
          <br />
          MARKET
        </div>
        <div className="space-y-1 opacity-75">
          {[100, 86, 72, 58].map((w) => (
            <div key={w} className="h-2 bg-white/80" style={{ width: `${w}%` }} />
          ))}
        </div>
      </div>
    ),
  },

  // Col 5
  {
    id: 'desert-studio',
    title: 'Dune Film Frame',
    category: 'Cinematography',
    year: '2025',
    col: 5,
    row: 0,
    aspect: 'h-24',
    art: () => (
      <div className="h-full w-full bg-gradient-to-b from-[#93C5FD] via-[#D6C3A5] to-[#785A3C]" />
    ),
  },
  {
    id: 'chrome-waterfall',
    title: 'Liquid Steel Cascade',
    category: '3D Simulation',
    year: '2026',
    col: 5,
    row: 1,
    aspect: 'h-44',
    art: () => (
      <div className="relative flex h-full w-full items-start justify-center overflow-hidden bg-[#32322F] pt-3">
        <div className="h-4 w-20 rounded-full bg-gradient-to-r from-[#52525B] via-[#F4F4F5] to-[#27272A] shadow-md" />
        <div className="absolute top-6 h-36 w-12 bg-gradient-to-b from-[#E4E4E7] via-[#71717A] to-[#D4D4D8] opacity-90 shadow-xl" />
      </div>
    ),
  },
  {
    id: 'try-together',
    title: 'Multiplayer Canvas',
    category: 'Interaction Design',
    year: '2026',
    col: 5,
    row: 2,
    aspect: 'h-32',
    art: () => (
      <div className="flex h-full w-full flex-col items-center justify-center bg-[#FEF08A] p-3 text-center text-[#18181B]">
        <div className="text-[12px] font-bold tracking-tight">Try it together</div>
        <div className="mt-2 flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#2563EB]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#EC4899]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#16A34A]" />
        </div>
      </div>
    ),
  },
  {
    id: 'opentag-stickers',
    title: 'OpenTag Mascots',
    category: 'Illustration',
    year: '2026',
    col: 5,
    row: 3,
    aspect: 'h-36',
    art: () => (
      <div className="relative flex h-full w-full flex-col items-center justify-center bg-white p-3">
        <div className="mb-1 flex gap-2">
          <span className="inline-block h-4 w-4 rounded-full bg-[#F97316]" />
          <span className="inline-block h-4 w-4 rotate-12 rounded-md bg-[#84CC16]" />
          <span className="inline-block h-4 w-4 rounded-full bg-[#3B82F6]" />
        </div>
        <div className="font-serif text-[22px] font-bold tracking-tight text-[#111111]">
          OpenTag
        </div>
      </div>
    ),
  },
]

export default function App() {
  const [stage, setStage] = useState<BuildStage>(3)
  const [targetExplode, setTargetExplode] = useState(0)
  const [explode, setExplode] = useState(0)
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 })
  const [selectedTile, setSelectedTile] = useState<PortfolioTile | null>(null)
  const [booked, setBooked] = useState(false)
  const targetRef = useRef(0)
  const currentRef = useRef(0)

  // Keyboard shortcuts: 1-3 stages, Space toggle explode, Esc close modal
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === '1') setStage(1)
      else if (e.key === '2') setStage(2)
      else if (e.key === '3') setStage(3)
      else if (e.key === ' ' && stage === 3 && !selectedTile) {
        e.preventDefault()
        const next = targetRef.current > 0.5 ? 0 : 1
        targetRef.current = next
        setTargetExplode(next)
      } else if (e.key === 'Escape') {
        setSelectedTile(null)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [stage, selectedTile])

  useEffect(() => {
    if (stage < 3) {
      targetRef.current = 0
      setTargetExplode(0)
    }
  }, [stage])

  // Smooth spring/lerp animation loop for 3D Z-axis explosion
  useEffect(() => {
    let rafId = 0
    const step = () => {
      const diff = targetRef.current - currentRef.current
      if (Math.abs(diff) > 0.0008) {
        currentRef.current += diff * 0.11
        setExplode(currentRef.current)
      } else if (currentRef.current !== targetRef.current) {
        currentRef.current = targetRef.current
        setExplode(currentRef.current)
      }
      rafId = requestAnimationFrame(step)
    }
    rafId = requestAnimationFrame(step)
    return () => cancelAnimationFrame(rafId)
  }, [])

  const updateTarget = (val: number) => {
    const clamped = Math.max(0, Math.min(1, val))
    targetRef.current = clamped
    setTargetExplode(clamped)
  }

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (stage !== 3 || selectedTile) return
    updateTarget(targetRef.current + e.deltaY * 0.0014)
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2
    setTilt({ rx: -ny * 5.5, ry: nx * 6.5 })
  }

  const handlePointerLeave = () => {
    setTilt({ rx: 0, ry: 0 })
  }

  const columns = Array.from({ length: 6 }, (_, c) => TILES.filter((t) => t.col === c))
  const revealOpacity = Math.max(0, Math.min(1, (explode - 0.35) / 0.55))

  return (
    <div
      onWheel={handleWheel}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative h-screen w-screen overflow-hidden bg-[#F7F7F5] select-none"
      style={{ perspective: '1250px' }}
    >
      {/* Floating Studio Top Navigation */}
      <header className="pointer-events-auto absolute inset-x-0 top-0 z-30 flex items-center justify-between px-5 pt-4 sm:px-7">
        <div className="rounded-full bg-white/90 px-3.5 py-1.5 text-[12px] font-semibold tracking-[-0.02em] text-neutral-900 shadow-xs backdrop-blur-md">
          baked.design
        </div>

        <div className="flex items-center gap-1.5 rounded-full bg-white/90 p-1 pl-4 text-[11.5px] font-medium text-neutral-600 shadow-xs backdrop-blur-md">
          <span className="hidden md:inline-flex items-center gap-4 pr-2">
            <span className="cursor-pointer transition-colors hover:text-neutral-950">case studies</span>
            <span className="cursor-pointer transition-colors hover:text-neutral-950">services</span>
            <span className="cursor-pointer transition-colors hover:text-neutral-950">pricing</span>
            <span className="cursor-pointer transition-colors hover:text-neutral-950">clients</span>
            <span className="cursor-pointer transition-colors hover:text-neutral-950">about</span>
          </span>
          <button
            type="button"
            onClick={() => {
              if (stage === 3) updateTarget(targetExplode > 0.5 ? 0 : 1)
            }}
            className="cursor-pointer rounded-full bg-[#141413] px-3.5 py-1.5 text-[11.5px] font-medium text-white transition-transform hover:scale-[1.03]"
          >
            {stage === 3 && explode > 0.55 ? 'implode wall' : 'book a call'}
          </button>
        </div>
      </header>

      {/* Revealed Editorial Content Layer underneath the 3D Exploding Portfolio Wall */}
      <div
        className="absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center transition-transform duration-150"
        style={{
          opacity: stage === 3 ? revealOpacity : 0,
          transform: `scale(${0.92 + revealOpacity * 0.08})`,
          pointerEvents: explode > 0.65 ? 'auto' : 'none',
        }}
      >
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-3.5 py-1 text-[11px] font-medium text-neutral-600 shadow-xs">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          Booking Q1 · Flagship Design Partner
        </div>
        <h1
          className="max-w-3xl text-4xl font-semibold leading-[1.04] tracking-[-0.045em] text-[#111111] sm:text-6xl"
          style={{ fontFamily: 'var(--font-soft-bold)' }}
        >
          We craft flagship products &amp; kinetic web identities.
        </h1>
        <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-neutral-500">
          From zero-to-one product architecture to tactile 3D launch sites, every pixel is built to explode past ordinary templates.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => setBooked(true)}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#141413] px-6 py-3 text-[13px] font-medium text-white shadow-lg transition-transform hover:scale-[1.03] active:scale-[0.98]"
          >
            {booked ? 'Intro call reserved ✓' : 'Book a 20-min intro call'}
            {!booked && <ArrowUpRight className="h-3.5 w-3.5" />}
          </button>
          <button
            type="button"
            onClick={() => updateTarget(0)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-neutral-300 bg-white px-5 py-3 text-[13px] font-medium text-neutral-700 hover:bg-neutral-50"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            收拢作品墙
          </button>
        </div>
      </div>

      {/* 3D Perspective 6-Column Spatial Portfolio Wall */}
      <div
        className="absolute inset-0 z-20 flex items-center justify-center"
        style={{
          transformStyle: 'preserve-3d',
          transform: `rotateX(${tilt.rx * (1 - explode * 0.6)}deg) rotateY(${tilt.ry * (1 - explode * 0.6)}deg)`,
          transition: 'transform 160ms ease-out',
          pointerEvents: explode > 0.72 ? 'none' : 'auto',
        }}
      >
        <div
          className="grid w-[112vw] max-w-[1640px] grid-cols-3 gap-3.5 px-4 sm:grid-cols-6 sm:gap-4"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {columns.map((colTiles, colIdx) => {
            const colOffsetY = colIdx % 2 === 0 ? -18 : 22
            return (
              <div
                key={colIdx}
                className="flex flex-col gap-3.5 sm:gap-4"
                style={{
                  transform: `translateY(${colOffsetY}px)`,
                  transformStyle: 'preserve-3d',
                }}
              >
                {colTiles.map((tile, rowIdx) => {
                  const dx = tile.col - 2.5
                  const dy = tile.row - 1.5
                  const dist = Math.hypot(dx, dy) + 0.35

                  const p = Math.pow(explode, 1.15)
                  const tx = dx * p * 310 * (0.75 + dist * 0.14)
                  const ty = dy * p * 230 * (0.75 + dist * 0.14)
                  const tz = p * (480 + dist * 220)
                  const rotY = dx * p * 16
                  const rotX = -dy * p * 14
                  const tileOpacity = Math.max(0, 1 - Math.pow(explode, 1.8) * (0.9 + (rowIdx % 2) * 0.2))

                  return (
                    <button
                      key={tile.id}
                      type="button"
                      onClick={() => {
                        if (stage >= 2 && explode < 0.3) setSelectedTile(tile)
                      }}
                      className={`group relative w-full ${tile.aspect} overflow-hidden rounded-xl text-left transition-shadow duration-200 ${
                        stage === 1
                          ? 'cursor-default border border-black/[0.04] bg-[#EAEAE5] shadow-none'
                          : 'cursor-pointer bg-white shadow-[0_6px_22px_rgba(0,0,0,0.06)] ring-1 ring-black/[0.04] hover:shadow-[0_14px_34px_rgba(0,0,0,0.12)]'
                      }`}
                      style={{
                        transform: `translate3d(${tx}px, ${ty}px, ${tz}px) rotateX(${rotX}deg) rotateY(${rotY}deg)`,
                        opacity: tileOpacity,
                        willChange: 'transform, opacity',
                      }}
                    >
                      {stage === 1 ? (
                        <div className="flex h-full w-full flex-col justify-between p-3 opacity-45">
                          <div className="h-1.5 w-10 rounded-full bg-neutral-400/50" />
                          <div className="h-1.5 w-16 rounded-full bg-neutral-400/35" />
                        </div>
                      ) : (
                        <>
                          {tile.art()}
                          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/65 via-black/25 to-transparent px-2.5 pb-2 pt-5 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                            <span className="truncate text-[10.5px] font-medium text-white">
                              {tile.title}
                            </span>
                            <span className="text-[9.5px] text-white/75">{tile.year}</span>
                          </div>
                        </>
                      )}
                    </button>
                  )
                })}
              </div>
            )
          })}
        </div>
      </div>

      {/* Centered Focal Black Pill CTA */}
      <div
        className="pointer-events-none absolute inset-0 z-25 flex items-center justify-center"
        style={{ opacity: Math.max(0, 1 - explode * 2.2) }}
      >
        <button
          type="button"
          onClick={() => {
            if (stage === 3) updateTarget(1)
          }}
          className="pointer-events-auto inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#141413] px-5 py-2.5 text-[13px] font-medium tracking-[-0.01em] text-white shadow-[0_14px_38px_rgba(0,0,0,0.28)] transition-transform hover:scale-105 active:scale-95"
        >
          <span>Book a call</span>
          {stage === 3 && <Sparkles className="h-3.5 w-3.5 text-amber-300" />}
        </button>
      </div>

      {/* Single Unified Quiet Floating Control Pill */}
      <div className="pointer-events-none fixed inset-x-0 bottom-5 z-30 flex justify-center px-4">
        <div className="pointer-events-auto flex items-center gap-2 rounded-full border border-black/[0.09] bg-white/88 p-1.5 shadow-[0_14px_40px_rgba(0,0,0,0.11)] backdrop-blur-xl">
          <div className="flex items-center gap-0.5 rounded-full bg-black/[0.045] p-0.5">
            {STAGES.map((item) => (
              <button
                key={item.stage}
                type="button"
                onClick={() => setStage(item.stage)}
                className={`cursor-pointer whitespace-nowrap rounded-full px-3 py-1 text-[11px] font-medium transition-all ${
                  stage === item.stage
                    ? 'bg-white text-[#141413] shadow-xs'
                    : 'text-neutral-500 hover:text-neutral-900'
                }`}
              >
                <span className="mr-1 font-mono text-[9.5px] opacity-55">0{item.stage}</span>
                <span>{item.label}</span>
              </button>
            ))}
          </div>

          {stage === 3 && (
            <>
              <div className="h-4 w-px bg-black/10" />
              <button
                type="button"
                onClick={() => updateTarget(targetExplode > 0.5 ? 0 : 1)}
                className="cursor-pointer whitespace-nowrap rounded-full bg-[#141413] px-3 py-1 text-[11px] font-medium text-white transition-transform hover:scale-[1.03]"
              >
                {targetExplode > 0.5 ? '收拢网格' : '炸开扩散'}
              </button>
              <input
                type="range"
                min={0}
                max={100}
                value={Math.round(explode * 100)}
                onChange={(e) => updateTarget(Number(e.target.value) / 100)}
                aria-label="3D explode progress"
                className="hidden w-24 accent-[#141413] cursor-pointer sm:block"
              />
              <span className="w-8 pr-1 text-right font-mono text-[10.5px] text-neutral-500">
                {Math.round(explode * 100)}%
              </span>
            </>
          )}
        </div>
      </div>

      {/* Case Study Quick Inspect Modal */}
      <AnimatePresence>
        {selectedTile && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedTile(null)}
            className="absolute inset-0 z-40 flex items-center justify-center bg-black/35 p-6 backdrop-blur-xs"
          >
            <motion.div
              initial={{ scale: 0.92, y: 12 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.94, y: 8 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-black/10"
            >
              <div className="h-56 w-full">{selectedTile.art()}</div>
              <div className="flex items-center justify-between p-4">
                <div>
                  <div className="text-[14px] font-semibold text-neutral-900">
                    {selectedTile.title}
                  </div>
                  <div className="text-[12px] text-neutral-500">
                    {selectedTile.category} · {selectedTile.year}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedTile(null)}
                  className="cursor-pointer rounded-full p-1.5 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-900"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
