"use client"

import { useEffect, useRef, useState } from "react"

type Item = { id: string; label: string }

export default function CaseStudyNav({
    items,
    variant = "tabs",
    font = "var(--font-inconsolata)",
}: {
    items: Item[]
    /* Font for the section names, so they can match the case study. */
    font?: string
    /* "list" is a vertical list (used in its own little window); "tabs" is the bar on top. */
    variant?: "tabs" | "list"
}) {
    const [active, setActive] = useState(items[0]?.id)
    const navRef = useRef<HTMLDivElement | null>(null)
    const scrollerRef = useRef<HTMLElement | null>(null)

    useEffect(() => {
        const anchor = document.getElementById(items[0]?.id) ?? navRef.current
        let el = anchor?.parentElement
        while (el) {
            const overflow = getComputedStyle(el).overflowY
            if (overflow === "auto" || overflow === "scroll") break
            el = el.parentElement
        }
        if (!el) return
        scrollerRef.current = el

        const onScroll = () => {
            let current = items[0]?.id
            for (const item of items) {
                const section = document.getElementById(item.id)
                if (!section) continue
                const top =
                    section.getBoundingClientRect().top -
                    el!.getBoundingClientRect().top
                if (top <= 80) current = item.id
            }
            setActive(current)
        }

        onScroll()
        el.addEventListener("scroll", onScroll, { passive: true })
        return () => el?.removeEventListener("scroll", onScroll)
    }, [items])

    const go = (id: string) => {
        const section = document.getElementById(id)
        const scroller = scrollerRef.current
        if (!section || !scroller) return
        const top =
            section.getBoundingClientRect().top -
            scroller.getBoundingClientRect().top +
            scroller.scrollTop -
            12
        scroller.scrollTo({ top, behavior: "smooth" })
        // check again once the smooth scroll settles, in case images above loaded
        window.setTimeout(() => {
            const again =
                section.getBoundingClientRect().top -
                scroller.getBoundingClientRect().top +
                scroller.scrollTop -
                12
            if (Math.abs(again - scroller.scrollTop) > 4)
                scroller.scrollTo({ top: again, behavior: "smooth" })
        }, 700)
    }

    if (variant === "list") {
        return (
            <nav ref={navRef} aria-label="Sections">
                <ul className="flex flex-col gap-3 py-1">
                    {items.map((item) => {
                        const on = active === item.id
                        return (
                            <li key={item.id}>
                                <button
                                    type="button"
                                    onClick={() => go(item.id)}
                                    aria-current={on ? "true" : undefined}
                                    className="origin-left text-left transition-all duration-200 hover:scale-105 hover:opacity-100"
                                    style={{
                                        fontFamily: font,
                                        fontSize: 15,
                                        fontWeight: on ? 600 : 500,
                                        color: "#000000",
                                        opacity: on ? 1 : 0.45,
                                    }}
                                >
                                    {item.label}
                                </button>
                            </li>
                        )
                    })}
                </ul>
            </nav>
        )
    }

    return (
        <div
            ref={navRef}
            className="sticky top-0 z-20 py-3"
            style={{ background: "#f8f3cf" }}
        >
            <div
                className="flex w-full overflow-x-auto rounded-[10px]"
                style={{
                    fontFamily: font,
                    border: "1px solid var(--cs-line, #C9BD91)",
                }}
            >
                {items.map((item, i) => (
                    <button
                        key={item.id}
                        onClick={() => go(item.id)}
                        className="flex-1 whitespace-nowrap px-3 py-2.5 text-[12px] font-bold transition-colors duration-200"
                        style={{
                            background:
                                active === item.id
                                    ? "var(--cs-accent, #C4B183)"
                                    : "transparent",
                            borderLeft:
                                i === 0
                                    ? "none"
                                    : "1px solid var(--cs-line, #C9BD91)",
                            color: "#000000",
                        }}
                        onMouseEnter={(e) => {
                            if (active !== item.id)
                                e.currentTarget.style.background =
                                    "var(--cs-fill, #E6DCB8)"
                        }}
                        onMouseLeave={(e) => {
                            if (active !== item.id)
                                e.currentTarget.style.background = "transparent"
                        }}
                    >
                        {item.label}
                    </button>
                ))}
            </div>
        </div>
    )
}