"use client"

import Image from "next/image"
import { motion, useInView, useMotionValue, useSpring } from "motion/react"
import { useEffect, useRef, useState } from "react"

/* Text colour can be overridden with --cs-ink and --cs-ink-soft (dark sections).
   Fonts can be overridden per case study with --cs-heading, --cs-body and --cs-label. */
const mono = "var(--cs-label, var(--font-inconsolata))"
const sans = "var(--cs-body, var(--font-open-sans))"
const heading = "var(--cs-heading, var(--font-open-sans))"
const headingWeight = "var(--cs-heading-weight, 700)" as unknown as number

export function Reveal({
    children,
    delay = 0,
    className = "",
}: {
    children: React.ReactNode
    delay?: number
    className?: string
}) {
    return (
        <motion.div
            className={className}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay, ease: "easeOut" }}
        >
            {children}
        </motion.div>
    )
}

export function Section({
    id,
    children,
    ruled = false,
}: {
    id?: string
    children: React.ReactNode
    /* Thin line above the section and tighter spacing. Used on the Failure Museum. */
    ruled?: boolean
}) {
    if (ruled) {
        return (
            <section
                id={id}
                className="mt-16 scroll-mt-20 pt-12"
                style={{ borderTop: "1px solid var(--cs-line)" }}
            >
                {children}
            </section>
        )
    }
    return (
        <section id={id} className="mt-24 scroll-mt-20 md:mt-32">
            {children}
        </section>
    )
}

export function SectionHeader({
    label,
    title,
    intro,
}: {
    label?: string
    title: string
    intro?: string
}) {
    return (
        <Reveal>
            {label && (
                <p
                    className="mb-3 text-[12px] font-bold uppercase tracking-[0.14em]"
                    style={{ fontFamily: mono, color: "var(--cs-accent)" }}
                >
                    {label}
                </p>
            )}
            <h2
                className="cs-h2 text-[28px] leading-[1.2] md:text-[34px]"
                style={{
                    fontFamily: heading,
                    fontWeight: headingWeight,
                    color: "var(--cs-ink, #000000)",
                }}
            >
                {title}
            </h2>
            {intro && (
                <p
                    className="cs-intro mt-4 text-[18px] leading-[1.6]"
                    style={{ fontFamily: sans, color: "var(--cs-ink-soft, rgba(0,0,0,0.58))" }}
                >
                    {intro}
                </p>
            )}
        </Reveal>
    )
}

export function Body({ children }: { children: React.ReactNode }) {
    return (
        <Reveal>
            <p
                className="mt-6 text-[length:var(--cs-body-size,16px)] leading-[1.75]"
                style={{ fontFamily: sans, color: "var(--cs-ink, #000000)" }}
            >
                {children}
            </p>
        </Reveal>
    )
}

export function Insight({
    children,
    tight = false,
}: {
    children: React.ReactNode
    tight?: boolean
}) {
    return (
        <Reveal>
            <div className={tight ? "mt-10" : "my-16"}>
                <p
                    className="cs-insight text-[26px] leading-[1.35] md:text-[32px]"
                    style={{
                        fontFamily: heading,
                        fontWeight: headingWeight,
                        color: "var(--cs-ink, #000000)",
                    }}
                >
                    {children}
                </p>
            </div>
        </Reveal>
    )
}

export function Callout({
    label,
    children,
}: {
    label?: string
    children: React.ReactNode
    filled?: boolean
}) {
    return (
        <Reveal>
            <div className="mt-10 py-1 pl-6" style={{ borderLeft: "3px solid var(--cs-accent)" }}>
                {label && (
                    <p
                        className="mb-3 text-[11px] font-bold uppercase tracking-[0.14em]"
                        style={{ fontFamily: mono, color: "var(--cs-accent)" }}
                    >
                        {label}
                    </p>
                )}
                <div
                    className="text-[19px] font-semibold leading-[1.55]"
                    style={{ fontFamily: sans, color: "var(--cs-ink, #000000)" }}
                >
                    {children}
                </div>
            </div>
        </Reveal>
    )
}

function CountUp({ value }: { value: string }) {
    const ref = useRef<HTMLSpanElement | null>(null)
    const inView = useInView(ref, { once: true, amount: 0.5 })
    const match = value.match(/^([^\d]*)([\d.]+)(.*)$/)
    const [shown, setShown] = useState(match ? match[1] + "0" + match[3] : value)

    const mv = useMotionValue(0)
    const spring = useSpring(mv, { duration: 1100, bounce: 0 })

    useEffect(() => {
        if (!match || !inView) return
        mv.set(parseFloat(match[2]))
    }, [inView, mv, match])

    useEffect(() => {
        if (!match) return
        return spring.on("change", (v) => {
            const decimals = match[2].includes(".") ? 2 : 0
            setShown(match[1] + v.toFixed(decimals) + match[3])
        })
    }, [spring, match])

    if (!match) return <span ref={ref}>{value}</span>
    return <span ref={ref}>{shown}</span>
}

export function StatRow({
    stats,
}: {
    stats: { value: string; label: string }[]
    filled?: boolean
}) {
    return (
        <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-3">
            {stats.map((s, i) => (
                <Reveal key={s.value} delay={i * 0.08}>
                    <div className="pt-5" style={{ borderTop: "2px solid var(--cs-accent)" }}>
                        <p
                            className="cs-stat text-[44px] leading-none md:text-[52px]"
                            style={{
                                fontFamily: heading,
                                fontWeight: headingWeight,
                                color: "var(--cs-ink, #000000)",
                            }}
                        >
                            {s.value}
                        </p>
                        <p
                            className="mt-4 text-[14px] leading-[1.55]"
                            style={{
                                fontFamily: sans,
                                color: "var(--cs-ink-soft, rgba(0,0,0,0.65))",
                            }}
                        >
                            {s.label}
                        </p>
                    </div>
                </Reveal>
            ))}
        </div>
    )
}

export function Feature({
    label,
    text,
    pill,
}: {
    label: string
    text: string
    pill: string
    filled?: boolean
}) {
    return (
        <Reveal>
            <div className="mt-12" style={{ borderTop: "1px solid var(--cs-line)" }}>
                <div className="flex flex-wrap items-center gap-3 pt-5">
                    <p
                        className="text-[12px] font-bold uppercase tracking-[0.14em]"
                        style={{ fontFamily: mono, color: "var(--cs-ink, #000000)" }}
                    >
                        {label}
                    </p>
                    <span
                        className="rounded-[18px] px-3 py-1 text-[11px] font-bold"
                        style={{
                            fontFamily: mono,
                            color: "var(--cs-ink-soft, rgba(0,0,0,0.6))",
                            background: "var(--cs-pill)",
                        }}
                    >
                        {pill}
                    </span>
                </div>
                <p
                    className="mt-3 max-w-[68ch] text-[16px] leading-[1.7]"
                    style={{ fontFamily: sans, color: "var(--cs-ink, #000000)" }}
                >
                    {text}
                </p>
            </div>
        </Reveal>
    )
}

export function Shot({
    src,
    alt = "",
    width = 1300,
    height = 730,
}: {
    src: string
    alt?: string
    /* Pass the image's real size so the rounded frame matches its shape. */
    width?: number
    height?: number
}) {
    return (
        <Reveal>
            {/* The wrapper does the rounding: SVG images don't always clip their own corners. */}
            <div
                className="mx-auto mt-12 overflow-hidden rounded-[14px]"
                style={{
                    aspectRatio: `${width} / ${height}`,
                    width: `min(100%, calc((88vh - 200px) * ${width} / ${height}))`,
                }}
            >
                <Image
                    src={src}
                    alt={alt}
                    width={width}
                    height={height}
                    className="h-full w-full"
                />
            </div>
        </Reveal>
    )
}

/* Static grid of phone screens. Use for screens that carry an argument. */
export function ScreenGrid({
    screens,
    columns = 3,
}: {
    screens: { src: string; caption?: string }[]
    columns?: 2 | 3 | 4
}) {
    const cols =
        columns === 2 ? "sm:grid-cols-2" : columns === 3 ? "sm:grid-cols-3" : "sm:grid-cols-4"

    return (
        <div className={`mt-12 grid grid-cols-2 gap-8 sm:gap-10 ${cols}`}>
            {screens.map((s, i) => (
                <Reveal key={s.src} delay={i * 0.07}>
                    <Image
                        src={s.src}
                        alt={s.caption || ""}
                        width={420}
                        height={910}
                        className="mx-auto w-full max-w-[220px] rounded-[12px]"
                    />
                    {s.caption && (
                        <p
                            className="mx-auto mt-3 max-w-[220px] text-[12px] leading-[1.4]"
                            style={{
                                fontFamily: mono,
                                color: "var(--cs-ink-soft, rgba(0,0,0,0.6))",
                            }}
                        >
                            {s.caption}
                        </p>
                    )}
                </Reveal>
            ))}
        </div>
    )
}

/* Scrolling strip of phone screens. Pauses on hover. Use for showing off
   the visual system, not for screens a reader needs to study. */
export function ScreenMarquee({
    screens,
    speed = 40,
}: {
    screens: { src: string; caption?: string }[]
    speed?: number
}) {
    const doubled = [...screens, ...screens]

    return (
        <Reveal>
            <div className="group relative mt-12 overflow-hidden">
                <div
                    className="flex w-max gap-5 group-hover:[animation-play-state:paused]"
                    style={{ animation: `marquee ${speed}s linear infinite` }}
                >
                    {doubled.map((s, i) => (
                        <div key={i} className="w-[180px] shrink-0 md:w-[220px]">
                            <Image
                                src={s.src}
                                alt={s.caption || ""}
                                width={420}
                                height={910}
                                className="w-full rounded-[12px]"
                            />
                            {s.caption && (
                                <p
                                    className="mt-3 text-[12px] leading-[1.4]"
                                    style={{
                                        fontFamily: mono,
                                        color: "var(--cs-ink-soft, rgba(0,0,0,0.6))",
                                    }}
                                >
                                    {s.caption}
                                </p>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </Reveal>
    )
}

export function DecisionGrid({ items }: { items: { title: string; text: string }[] }) {
    return (
        <div className="mt-10">
            {items.map((item, i) => (
                <Reveal key={item.title} delay={i * 0.04}>
                    <div
                        className="grid grid-cols-1 gap-x-10 gap-y-3 py-7 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
                        style={{ borderTop: "1px solid var(--cs-line)" }}
                    >
                        <h3
                            className="cs-h3 text-[20px] leading-[1.3]"
                            style={{
                                fontFamily: heading,
                                fontWeight: headingWeight,
                                color: "var(--cs-ink, #000000)",
                            }}
                        >
                            {item.title}
                        </h3>
                        <p
                            className="text-[15px] leading-[1.7]"
                            style={{
                                fontFamily: sans,
                                color: "var(--cs-ink-soft, rgba(0,0,0,0.75))",
                            }}
                        >
                            {item.text}
                        </p>
                    </div>
                </Reveal>
            ))}
        </div>
    )
}

export function Step({
    number,
    label,
    title,
    children,
}: {
    number: string
    label: string
    title: string
    children: React.ReactNode
}) {
    return (
        <Reveal>
            <div className="mt-10 flex gap-5">
                <div className="shrink-0">
                    <div
                        className="flex h-11 w-11 items-center justify-center rounded-full text-[17px] font-bold"
                        style={{
                            background: "var(--cs-accent)",
                            fontFamily: mono,
                            color: "#FFFFFF",
                        }}
                    >
                        {number}
                    </div>
                </div>

                <div className="min-w-0 flex-1">
                    <p
                        className="text-[12px] font-bold uppercase tracking-[0.14em]"
                        style={{ fontFamily: mono, color: "var(--cs-accent)" }}
                    >
                        {label}
                    </p>
                    <h3
                        className="mt-1 text-[20px] font-bold"
                        style={{ fontFamily: sans, color: "var(--cs-ink, #000000)" }}
                    >
                        {title}
                    </h3>
                    <div
                        className="mt-3 text-[16px] leading-[1.7]"
                        style={{ fontFamily: sans, color: "var(--cs-ink, #000000)" }}
                    >
                        {children}
                    </div>
                </div>
            </div>
        </Reveal>
    )
}

export function Clip({ src, caption }: { src: string; caption?: string }) {
    return (
        <Reveal>
            <div className="mx-auto mt-12 max-w-[720px]">
                <video
                    src={src}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full rounded-[14px]"
                />
                {caption && (
                    <p
                        className="mt-3 text-[13px]"
                        style={{ fontFamily: mono, color: "var(--cs-ink-soft, rgba(0,0,0,0.6))" }}
                    >
                        {caption}
                    </p>
                )}
            </div>
        </Reveal>
    )
}
/* Final screens with a switch to see the wireframe underneath each one. */
export function ScreenToggle({
    screens,
    width = 1440,
    height = 1024,
}: {
    /* Size of the screens, so nothing gets cropped. */
    width?: number
    height?: number
    screens: {
        label: string
        title: string
        text: string
        final: string
        wire: string
    }[]
}) {
    const [i, setI] = useState(0)
    const [view, setView] = useState<"final" | "wire">("final")
    const s = screens[i]

    return (
        <Reveal>
            <div
                className="mx-auto mt-12"
                style={{ maxWidth: `min(100%, calc((88vh - 290px) * ${width} / ${height}))` }}
            >
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-2" role="tablist">
                        {screens.map((x, k) => (
                            <button
                                key={x.label}
                                type="button"
                                role="tab"
                                aria-selected={k === i}
                                onClick={() => setI(k)}
                                className="rounded-[18px] px-3 py-1 text-[12px] font-bold transition-colors"
                                style={{
                                    fontFamily: mono,
                                    background: k === i ? "var(--cs-accent)" : "var(--cs-pill)",
                                    color:
                                        k === i
                                            ? "#FFFFFF"
                                            : "var(--cs-ink-soft, rgba(0,0,0,0.65))",
                                }}
                            >
                                {x.label}
                            </button>
                        ))}
                    </div>

                    <div
                        className="flex shrink-0 rounded-[18px] p-1"
                        style={{ background: "var(--cs-pill)" }}
                    >
                        {(["wire", "final"] as const).map((v) => (
                            <button
                                key={v}
                                type="button"
                                aria-pressed={view === v}
                                onClick={() => setView(v)}
                                className="rounded-[14px] px-4 py-1 text-[12px] font-bold transition-colors"
                                style={{
                                    fontFamily: mono,
                                    background: view === v ? "#FFFFFF" : "transparent",
                                    color:
                                        view === v
                                            ? "#111111"
                                            : "var(--cs-ink-soft, rgba(0,0,0,0.55))",
                                }}
                            >
                                {v === "wire" ? "Wireframe" : "Final"}
                            </button>
                        ))}
                    </div>
                </div>

                <div
                    className="relative mt-5 w-full overflow-hidden rounded-[var(--cs-radius,14px)] bg-white"
                    style={{
                        border: "1px solid var(--cs-line)",
                        aspectRatio: `${width} / ${height}`,
                    }}
                >
                    <Image
                        key={s.final}
                        src={s.final}
                        alt={`${s.title}, final design`}
                        fill
                        sizes="(max-width: 780px) 100vw, 780px"
                        className={`object-cover transition-opacity duration-300 ${view === "final" ? "opacity-100" : "opacity-0"}`}
                    />
                    <Image
                        key={s.wire}
                        src={s.wire}
                        alt={`${s.title}, wireframe`}
                        fill
                        sizes="(max-width: 780px) 100vw, 780px"
                        className={`object-cover transition-opacity duration-300 ${view === "wire" ? "opacity-100" : "opacity-0"}`}
                    />
                </div>

                <h3
                    className="cs-h3 mt-5 text-[20px] leading-[1.3]"
                    style={{
                        fontFamily: heading,
                        fontWeight: headingWeight,
                        color: "var(--cs-ink, #000000)",
                    }}
                >
                    {s.title}
                </h3>
                <p
                    className="mt-2 max-w-[68ch] text-[16px] leading-[1.7]"
                    style={{ fontFamily: sans, color: "var(--cs-ink, #000000)" }}
                >
                    {s.text}
                </p>
            </div>
        </Reveal>
    )
}

/* Live Figma prototype. Shows a poster until someone clicks, so the heavy
   Figma embed only loads for people who actually want to try it. Hovering
   the poster shows the same cursor pill as the chicks and the Ghibli TV. */
export function PrototypeEmbed({
    src,
    openHref,
    poster,
    alt = "",
    width = 1440,
    height = 1024,
    space = "150px",
    phone = false,
    desktop = false,
}: {
    /* Not needed any more, the embed is built from openHref. Kept so older pages still work. */
    src?: string
    openHref: string
    poster: string
    alt?: string
    /* Size of the Figma frame, so the box is the same shape as the screen. */
    width?: number
    height?: number
    /* How much of the window height to leave free around the prototype. */
    space?: string
    /* Draws a simple phone bezel around mobile prototypes. */
    phone?: boolean
    /* Draws a thin dark screen border around desktop prototypes. */
    desktop?: boolean
}) {
    const [live, setLive] = useState(false)
    const [hovering, setHovering] = useState(false)
    const [pos, setPos] = useState({ x: 0, y: 0 })

    // Figma's older embed style is the one that actually hides its buttons (hide-ui=1),
    // so the embed is built from the normal prototype link
    const embedSrc = (() => {
        try {
            const u = new URL(openHref)
            u.searchParams.set("scaling", "contain")
            u.searchParams.set("content-scaling", "fixed")
            u.searchParams.set("hide-ui", "1")
            return `https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(u.toString())}`
        } catch {
            return src ?? openHref
        }
    })()

    return (
        <div className="mt-4">
            <div
                className="mx-auto"
                style={{
                    maxWidth: `min(100%, calc((100vh - ${space}) * ${width} / ${height}))`,
                }}
            >
                <div data-proto className="relative">
                    <div
                        className={
                            phone
                                ? "rounded-[40px] p-[9px] shadow-[0_18px_40px_rgba(31,42,22,0.25)]"
                                : desktop
                                  ? "rounded-[16px] p-[1.5px] shadow-[0_18px_40px_rgba(8,28,52,0.35)]"
                                  : ""
                        }
                        style={
                            phone
                                ? { background: "#1F2A16" }
                                : desktop
                                  ? { background: "#0B0B0D" }
                                  : undefined
                        }
                    >
                        <div
                            className={`relative w-full overflow-hidden bg-white ${phone ? "rounded-[31px]" : desktop ? "rounded-[13.5px]" : "rounded-[24px]"}`}
                            style={{
                                aspectRatio: `${width} / ${height}`,
                                border: phone || desktop ? undefined : "1px solid var(--cs-line)",
                                // Makes Safari clip the Figma embed to the rounded corners too
                                isolation: "isolate",
                                WebkitMaskImage: "-webkit-radial-gradient(white, black)",
                            }}
                        >
                            {live ? (
                                <iframe
                                    src={embedSrc}
                                    title={alt || "Live prototype"}
                                    allowFullScreen
                                    className="absolute inset-0 h-full w-full"
                                    style={{ border: 0 }}
                                />
                            ) : (
                                <button
                                    type="button"
                                    onClick={() => {
                                        // On phones the embed is too small to use, so open it full screen instead
                                        if (window.innerWidth < 640) {
                                            window.open(openHref, "_blank", "noopener")
                                        } else {
                                            setLive(true)
                                        }
                                    }}
                                    onMouseEnter={() => setHovering(true)}
                                    onMouseLeave={() => setHovering(false)}
                                    onMouseMove={(e) => {
                                        // Measured from the outer wrapper so the pill isn't cut off by the rounded frame
                                        const box = e.currentTarget.closest("[data-proto]")
                                        if (!box) return
                                        const r = box.getBoundingClientRect()
                                        setPos({ x: e.clientX - r.left, y: e.clientY - r.top })
                                    }}
                                    className="absolute inset-0 block h-full w-full cursor-none transition-transform duration-300 ease-out hover:scale-[1.01] active:scale-[0.99]"
                                    style={{ cursor: "none" }}
                                    aria-label="Click to try the live prototype"
                                >
                                    <Image
                                        src={poster}
                                        alt={alt}
                                        fill
                                        priority
                                        sizes="(max-width: 780px) 100vw, 780px"
                                        className="object-cover"
                                    />
                                </button>
                            )}
                        </div>
                    </div>
                    {hovering && !live && (
                        <span
                            className="pointer-events-none absolute z-50 whitespace-nowrap"
                            style={{
                                left: pos.x + 14,
                                top: pos.y + 14,
                                background: "#B9CBA4",
                                border: "1px solid #000000",
                                borderRadius: 999,
                                textShadow: "none",
                                padding: "6px 16px",
                                fontFamily: "var(--font-inconsolata)",
                                fontWeight: 700,
                                fontSize: 12,
                                color: "#000000",
                            }}
                        >
                            Click to try the live prototype
                        </span>
                    )}
                </div>
                <div
                    className={`mt-2 flex text-[12px] ${phone ? "justify-center" : "justify-end"}`}
                    style={{ fontFamily: mono, color: "var(--cs-ink-soft, rgba(0,0,0,0.6))" }}
                >
                    <a
                        href={openHref}
                        target="_blank"
                        rel="noreferrer"
                        className="underline underline-offset-2"
                    >
                        Open full screen
                    </a>
                </div>
            </div>
        </div>
    )
}

/* Phone screens with tabs. Same idea as ScreenToggle, for mobile apps.
   The phone is sized from the window height so it always fits on screen. */
export function PhoneTour({
    screens,
}: {
    screens: { label: string; title: string; text: string; src: string }[]
}) {
    const [i, setI] = useState(0)
    const s = screens[i]

    return (
        <Reveal>
            <div className="mt-10">
                <div className="flex flex-wrap gap-2" role="tablist">
                    {screens.map((x, k) => (
                        <button
                            key={x.label}
                            type="button"
                            role="tab"
                            aria-selected={k === i}
                            onClick={() => setI(k)}
                            className="rounded-[18px] px-3 py-1 text-[12px] font-bold transition-colors"
                            style={{
                                fontFamily: mono,
                                background: k === i ? "var(--cs-accent)" : "var(--cs-pill)",
                                color: k === i ? "#FFFFFF" : "var(--cs-ink-soft, rgba(0,0,0,0.65))",
                            }}
                        >
                            {x.label}
                        </button>
                    ))}
                </div>

                <div className="mt-8 grid grid-cols-1 items-center gap-8 sm:grid-cols-[auto_minmax(0,1fr)] sm:gap-12">
                    <div
                        className="mx-auto rounded-[36px] p-[8px]"
                        style={{
                            width: "min(260px, calc((88vh - 300px) * 390 / 844))",
                            minWidth: 180,
                            background: "#0F160A",
                        }}
                    >
                        <div className="relative aspect-[390/844] overflow-hidden rounded-[28px] bg-white">
                            {screens.map((x, k) => (
                                <Image
                                    key={x.src}
                                    src={x.src}
                                    alt={x.title}
                                    fill
                                    sizes="260px"
                                    className={`object-cover transition-opacity duration-300 ${k === i ? "opacity-100" : "opacity-0"}`}
                                />
                            ))}
                        </div>
                    </div>
                    <div>
                        <h3
                            className="cs-h3 text-[24px] leading-[1.2]"
                            style={{
                                fontFamily: heading,
                                fontWeight: headingWeight,
                                color: "var(--cs-ink, #000000)",
                            }}
                        >
                            {s.title}
                        </h3>
                        <p
                            className="mt-2 max-w-[40ch] text-[16px] leading-[1.7]"
                            style={{ fontFamily: sans, color: "var(--cs-ink, #000000)" }}
                        >
                            {s.text}
                        </p>
                    </div>
                </div>
            </div>
        </Reveal>
    )
}