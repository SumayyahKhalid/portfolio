"use client"

import { useCallback, useEffect, useRef, useState } from "react"

const REOPEN_EVENT = "desktop:reopen"

/* Open/closed state for a desktop window. Closed windows come back when
   reopenWindows() is called, e.g. from a sidebar icon for the current page. */
export function useWindowOpen() {
    const [open, setOpen] = useState(true)
    const audioRef = useRef<HTMLAudioElement | null>(null)

    useEffect(() => {
        const a = new Audio("/click.mp3")
        a.volume = 0.5
        a.preload = "auto"
        audioRef.current = a

        const reopen = () => setOpen(true)
        window.addEventListener(REOPEN_EVENT, reopen)
        return () => window.removeEventListener(REOPEN_EVENT, reopen)
    }, [])

    const close = useCallback(() => {
        const a = audioRef.current
        if (a) {
            a.currentTime = 0
            a.play().catch(() => {})
        }
        setOpen(false)
    }, [])

    return { open, close }
}

export function reopenWindows() {
    window.dispatchEvent(new Event(REOPEN_EVENT))
}