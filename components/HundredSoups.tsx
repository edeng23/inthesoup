"use client"

import { useEffect, useId, useMemo, useState } from "react"
import { differenceInCalendarMonths, format, parseISO } from "date-fns"
import { AnimatePresence, motion } from "framer-motion"
import { allScreenings } from "@/lib/screenings"

const GOLD = "#E7C27D"
const GOLD_DIM = "#9C7C43"

const MILESTONE = 100

/** Brushed brass, the same casting as the marquee's bezel. */
const BRASS =
  "linear-gradient(160deg, #D9BB84 0%, #9C7C43 20%, #7A5C2C 38%, #C9A263 50%, #86673A 66%, #B59558 84%, #6B5029 100%)"

/**
 * The centenary banner: a crimson ribbon in a brass frame, hung under the
 * marquee to mark the hundredth soup. The "00" are two film reels turning,
 * steam comes off the number, and the whole run of films unspools beneath.
 * Clicking the number throws gold confetti.
 */
export default function HundredSoups() {
  const run = allScreenings.slice(0, MILESTONE)
  const first = run[0]
  const hundredth = run[MILESTONE - 1]

  const stats = useMemo(() => {
    if (!first || !hundredth) return null
    const months = differenceInCalendarMonths(parseISO(hundredth.date), parseISO(first.date)) + 1
    const years = run.map((s) => Number(s.year))
    const decades = new Set(years.map((y) => Math.floor(y / 10))).size
    return { months, decades, oldest: Math.min(...years) }
  }, [first, hundredth, run])

  const [bursts, setBursts] = useState<number[]>([])
  const celebrate = () => {
    const id = Date.now() + Math.random()
    setBursts((b) => [...b, id])
    window.setTimeout(() => setBursts((b) => b.filter((x) => x !== id)), 2600)
  }

  // One burst on arrival, once the banner has unfurled.
  useEffect(() => {
    const t = window.setTimeout(celebrate, 1400)
    return () => window.clearTimeout(t)
  }, [])

  if (!hundredth || !stats) return null

  return (
    <motion.section
      aria-label="One hundred soups"
      initial={{ opacity: 0, scaleY: 0.2, y: -30 }}
      animate={{ opacity: 1, scaleY: 1, y: 0 }}
      transition={{ duration: 1.1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
      style={{ transformOrigin: "top center" }}
      className="relative mx-auto mt-14 max-w-4xl sm:mt-16"
    >
      {/* Ribbon tails tucked behind the frame */}
      <RibbonTail side="left" />
      <RibbonTail side="right" />

      {/* Brass frame */}
      <div
        className="relative p-2 sm:p-2.5"
        style={{
          background: BRASS,
          borderRadius: "4px",
          boxShadow: [
            "inset 0 2px 0 rgba(255,246,226,0.45)",
            "inset 0 -3px 0 rgba(0,0,0,0.55)",
            "0 0 0 1px #2B1D0C",
            "0 30px 80px rgba(0,0,0,0.8)",
            `0 0 90px ${GOLD}26`,
          ].join(", "),
        }}
      >
        {/* Velvet face */}
        <div
          className="relative overflow-hidden px-5 pb-6 pt-8 text-center sm:px-12 sm:pb-8 sm:pt-10"
          style={{
            background: [
              "radial-gradient(120% 90% at 50% 0%, rgba(255,120,110,0.16), transparent 55%)",
              "repeating-linear-gradient(90deg, rgba(0,0,0,0.12) 0 2px, transparent 2px 5px)",
              "radial-gradient(140% 120% at 50% 30%, #7E161B 0%, #560D11 50%, #2C0609 100%)",
            ].join(", "),
            boxShadow: "inset 0 0 80px rgba(0,0,0,0.75), inset 0 2px 6px rgba(0,0,0,0.8)",
          }}
        >
          <DecoCorners />
          <GoldDust />

          {/* Overline */}
          <div
            className="relative flex items-center justify-center gap-3 font-[family-name:var(--font-display)] tracking-[0.42em] sm:gap-5"
            style={{ fontSize: "clamp(0.7rem, 1.6vw, 0.95rem)", color: GOLD }}
          >
            <Rule />
            <span>A Centenary Special</span>
            <Rule flip />
          </div>

          {/* The number */}
          <motion.button
            type="button"
            onClick={celebrate}
            aria-label="One hundred soups. Click to celebrate"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="relative mx-auto mt-3 block cursor-pointer select-none"
          >
            <Steam />
            <div
              className="relative flex items-center justify-center font-[family-name:var(--font-display)] leading-none"
              style={{ fontSize: "clamp(6.5rem, 24vw, 12.5rem)", gap: "0.06em" }}
            >
              <span className="foil" style={{ lineHeight: 0.8, paddingTop: "0.04em" }}>
                1
              </span>
              <Reel delay={0} />
              <Reel delay={-1.3} />
            </div>

            {/* Bursts */}
            <div className="pointer-events-none absolute left-1/2 top-1/2">
              <AnimatePresence>
                {bursts.map((id) => (
                  <Confetti key={id} />
                ))}
              </AnimatePresence>
            </div>
          </motion.button>

          <div
            className="foil relative mt-2 font-[family-name:var(--font-display)] leading-none"
            style={{ fontSize: "clamp(2rem, 6.5vw, 3.6rem)", letterSpacing: "0.5em", paddingLeft: "0.5em" }}
          >
            Soups
          </div>

          <div
            className="relative mx-auto mt-4 max-w-xl italic"
            style={{ fontSize: "clamp(1.1rem, 2.4vw, 1.45rem)", color: "#F1D9AE" }}
          >
            A hundred films. Omelettes at eight, play at nine, every single time.
          </div>

          {/* First and hundredth */}
          <div className="relative mx-auto mt-6 grid max-w-2xl grid-cols-[1fr_auto_1fr] items-center gap-3 sm:gap-5">
            <Bookend label="№ 001" title={first.title} date={first.date} align="right" />
            <div className="flex flex-col items-center gap-1" aria-hidden>
              <span className="block h-6 w-px" style={{ background: `linear-gradient(transparent, ${GOLD_DIM})` }} />
              <span className="block h-2.5 w-2.5 rotate-45" style={{ background: GOLD, boxShadow: `0 0 12px ${GOLD}` }} />
              <span className="block h-6 w-px" style={{ background: `linear-gradient(${GOLD_DIM}, transparent)` }} />
            </div>
            <Bookend label="№ 100" title={hundredth.title} date={hundredth.date} align="left" />
          </div>
        </div>

        {/* The run, unspooling */}
        <FilmStrip />

        {/* Stats plate */}
        <div
          className="flex flex-wrap items-center justify-center gap-x-6 gap-y-1 px-4 py-2.5 font-[family-name:var(--font-display)] tracking-[0.3em] sm:gap-x-10"
          style={{
            fontSize: "clamp(0.68rem, 1.5vw, 0.85rem)",
            color: "#2A1408",
            background: "linear-gradient(180deg, rgba(255,246,226,0.18), rgba(0,0,0,0.12))",
          }}
        >
          <span>{MILESTONE} films</span>
          <span aria-hidden>✦</span>
          <span>{stats.months} months</span>
          <span aria-hidden>✦</span>
          <span>
            {stats.decades} decades of cinema, from {stats.oldest}
          </span>
        </div>
      </div>
    </motion.section>
  )
}

/* -------------------------------------------------------------------------- */

/** A film reel drawn to sit in the type as a zero. */
function Reel({ delay }: { delay: number }) {
  const holes = [0, 72, 144, 216, 288]
  const uid = useId().replace(/:/g, "")
  return (
    <span
      className="reel relative inline-block"
      style={{ width: "0.6em", height: "0.6em", animationDelay: `${delay}s` }}
      aria-hidden
    >
      <svg viewBox="0 0 100 100" className="h-full w-full overflow-visible">
        <defs>
          <radialGradient id={`face-${uid}`} cx="38%" cy="30%" r="80%">
            <stop offset="0%" stopColor="#FFF4D6" />
            <stop offset="35%" stopColor="#E7C27D" />
            <stop offset="70%" stopColor="#A9823F" />
            <stop offset="100%" stopColor="#6B5029" />
          </radialGradient>
          <mask id={`holes-${uid}`}>
            <rect width="100" height="100" fill="white" />
            {holes.map((a) => (
              <circle
                key={a}
                cx={50 + 27 * Math.cos((a * Math.PI) / 180)}
                cy={50 + 27 * Math.sin((a * Math.PI) / 180)}
                r="12.5"
                fill="black"
              />
            ))}
            <circle cx="50" cy="50" r="5" fill="black" />
          </mask>
        </defs>
        <circle
          cx="50"
          cy="50"
          r="48"
          fill={`url(#face-${uid})`}
          mask={`url(#holes-${uid})`}
          style={{ filter: `drop-shadow(0 0 6px ${GOLD}aa)` }}
        />
        <circle cx="50" cy="50" r="44" fill="none" stroke="#6B5029" strokeWidth="1.5" opacity="0.6" />
        <circle cx="50" cy="50" r="11" fill="none" stroke="#6B5029" strokeWidth="2" opacity="0.7" />
      </svg>
    </span>
  )
}

/** Three wisps of steam lifting off the number. */
function Steam() {
  return (
    <div className="pointer-events-none absolute inset-x-0 -top-10 flex h-16 justify-center gap-8 sm:-top-14 sm:gap-14" aria-hidden>
      {[0, 1.1, 2.2].map((d, i) => (
        <span
          key={i}
          className="steam block h-16 w-5 rounded-full sm:h-20 sm:w-7"
          style={{
            animationDelay: `${d}s`,
            background: "radial-gradient(ellipse at center, rgba(255,240,215,0.55), transparent 70%)",
            filter: "blur(6px)",
          }}
        />
      ))}
    </div>
  )
}

/** Slow-rising motes of gold in the velvet. */
function GoldDust() {
  const motes = useMemo(
    () =>
      Array.from({ length: 22 }, (_, i) => ({
        left: `${(i * 37) % 100}%`,
        size: 1.5 + ((i * 7) % 3),
        delay: -((i * 1.7) % 9),
        duration: 7 + ((i * 3) % 6),
      })),
    []
  )
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden>
      {motes.map((m, i) => (
        <span
          key={i}
          className="dust absolute bottom-0 rounded-full"
          style={{
            left: m.left,
            width: m.size,
            height: m.size,
            background: "#FFE9B8",
            boxShadow: `0 0 6px ${GOLD}`,
            animationDelay: `${m.delay}s`,
            animationDuration: `${m.duration}s`,
          }}
        />
      ))}
    </div>
  )
}

/** Gold, cream and crimson paper thrown out from the number. */
function Confetti() {
  const pieces = useMemo(
    () =>
      Array.from({ length: 46 }, (_, i) => {
        const angle = (i / 46) * Math.PI * 2 + Math.random() * 0.4
        const dist = 120 + Math.random() * 220
        return {
          x: Math.cos(angle) * dist,
          y: Math.sin(angle) * dist * 0.7 - 40,
          fall: 90 + Math.random() * 120,
          rot: (Math.random() - 0.5) * 720,
          w: 5 + Math.random() * 6,
          h: 8 + Math.random() * 10,
          color: ["#E7C27D", "#FFF4DE", "#C9A263", "#B3262C", "#F6D58E"][i % 5],
          round: i % 4 === 0,
        }
      }),
    []
  )
  return (
    <>
      {pieces.map((p, i) => (
        <motion.span
          key={i}
          className="absolute block"
          style={{
            width: p.round ? p.w : p.w,
            height: p.round ? p.w : p.h,
            background: p.color,
            borderRadius: p.round ? "50%" : "1px",
            boxShadow: p.color === "#B3262C" ? "none" : `0 0 6px ${GOLD}88`,
          }}
          initial={{ x: 0, y: 0, opacity: 1, rotate: 0, scale: 0.4 }}
          animate={{
            x: [0, p.x, p.x * 1.08],
            y: [0, p.y, p.y + p.fall],
            rotate: p.rot,
            opacity: [1, 1, 0],
            scale: 1,
          }}
          exit={{ opacity: 0 }}
          transition={{ duration: 2.2, times: [0, 0.35, 1], ease: "easeOut" }}
        />
      ))}
    </>
  )
}

/** Every one of the hundred posters, running on a strip of film. */
function FilmStrip() {
  const posters = allScreenings.slice(0, MILESTONE)
  const strip = [...posters, ...posters]
  const sprockets =
    "repeating-linear-gradient(90deg, transparent 0 7px, rgba(243,230,206,0.85) 7px 17px, transparent 17px 24px)"

  return (
    <div className="relative overflow-hidden" style={{ background: "#0A0606" }}>
      <div className="mx-0 my-1.5 h-2 opacity-70" style={{ backgroundImage: sprockets, borderRadius: 2 }} />
      <div
        className="ticker-track gap-1.5"
        style={{ ["--ticker-duration" as string]: "120s", animationDirection: "reverse" }}
      >
        {strip.map((s, i) => (
          <img
            key={i}
            src={s.posterUrl}
            alt=""
            loading="lazy"
            title={`№ ${String(s.no).padStart(3, "0")} · ${s.title}`}
            className="poster-img h-20 w-[3.35rem] shrink-0 object-cover sm:h-24 sm:w-16"
            style={
              s.no === MILESTONE
                ? { border: `2px solid ${GOLD}`, boxShadow: `0 0 14px ${GOLD}` }
                : { filter: "sepia(0.35) saturate(0.85) brightness(0.8)" }
            }
          />
        ))}
      </div>
      <div className="mx-0 my-1.5 h-2 opacity-70" style={{ backgroundImage: sprockets, borderRadius: 2 }} />
      {/* Fade the strip into the frame at both ends */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: "linear-gradient(90deg, #0A0606, transparent 9%, transparent 91%, #0A0606)" }}
      />
    </div>
  )
}

function Bookend({
  label,
  title,
  date,
  align,
}: {
  label: string
  title: string
  date: string
  align: "left" | "right"
}) {
  return (
    <div className={align === "right" ? "text-right" : "text-left"}>
      <div
        className="font-[family-name:var(--font-display)] tracking-[0.3em]"
        style={{ fontSize: "clamp(0.62rem, 1.4vw, 0.78rem)", color: GOLD_DIM }}
      >
        {label} · {format(parseISO(date), "MMM yyyy").toUpperCase()}
      </div>
      <div
        className="mt-1 font-[family-name:var(--font-display)] leading-[1.05] tracking-[0.06em]"
        style={{ fontSize: "clamp(1rem, 2.6vw, 1.5rem)", color: "#FFF4DE" }}
      >
        {title}
      </div>
    </div>
  )
}

function Rule({ flip = false }: { flip?: boolean }) {
  return (
    <span className="flex items-center gap-1.5" style={{ flexDirection: flip ? "row-reverse" : "row" }} aria-hidden>
      <span className="block h-px w-8 sm:w-16" style={{ background: `linear-gradient(90deg, transparent, ${GOLD})` }} />
      <span className="block h-1.5 w-1.5 rotate-45" style={{ background: GOLD }} />
    </span>
  )
}

/** Stepped art-deco brackets in each corner of the velvet. */
function DecoCorners() {
  const corner = (pos: React.CSSProperties, sx: number, sy: number, key: string) => (
    <svg
      key={key}
      viewBox="0 0 40 40"
      className="pointer-events-none absolute h-8 w-8 sm:h-11 sm:w-11"
      style={{ ...pos, transform: `scale(${sx}, ${sy})` }}
      aria-hidden
    >
      <path d="M2 38 V2 H38" fill="none" stroke={GOLD} strokeWidth="1.5" opacity="0.85" />
      <path d="M8 38 V8 H38" fill="none" stroke={GOLD_DIM} strokeWidth="1" opacity="0.8" />
      <path d="M14 26 V14 H26" fill="none" stroke={GOLD} strokeWidth="1" opacity="0.6" />
    </svg>
  )
  return (
    <>
      {corner({ left: 8, top: 8 }, 1, 1, "tl")}
      {corner({ right: 8, top: 8 }, -1, 1, "tr")}
      {corner({ left: 8, bottom: 8 }, 1, -1, "bl")}
      {corner({ right: 8, bottom: 8 }, -1, -1, "br")}
    </>
  )
}

/** The swallow-tailed ends of the ribbon, folded back behind the frame. */
function RibbonTail({ side }: { side: "left" | "right" }) {
  const isLeft = side === "left"
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute top-[38%] hidden h-24 w-24 sm:block"
      style={{ [side]: "-4.25rem" }}
    >
      {/* The fold, in shadow */}
      <div
        className="absolute top-0 h-5 w-6"
        style={{
          [isLeft ? "right" : "left"]: 0,
          top: -20,
          background: "#2A0508",
          clipPath: isLeft ? "polygon(100% 0, 100% 100%, 0 100%)" : "polygon(0 0, 100% 100%, 0 100%)",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background: "linear-gradient(180deg, #8A1A1F, #5A0D11 60%, #3D080B)",
          clipPath: isLeft
            ? "polygon(0 0, 100% 0, 100% 100%, 0 100%, 26% 50%)"
            : "polygon(0 0, 100% 0, 74% 50%, 100% 100%, 0 100%)",
          boxShadow: "inset 0 0 20px rgba(0,0,0,0.6)",
        }}
      />
      <div
        className="absolute inset-x-0 top-2 h-px"
        style={{ background: `${GOLD}66`, [isLeft ? "left" : "right"]: "18%" }}
      />
      <div
        className="absolute inset-x-0 bottom-2 h-px"
        style={{ background: `${GOLD}66`, [isLeft ? "left" : "right"]: "18%" }}
      />
    </div>
  )
}
