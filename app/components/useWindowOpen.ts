"use client"

import { useCallback, useEffect, useId, useRef, useState } from "react"

const REOPEN_EVENT = "desktop:reopen"
const CHANGE_EVENT = "desktop:windows-changed"

/* Which windows on the page are open right now, and whether the last thing
   that happened was someone closing one. The "you closed everything" prompt
   reads this, so it only shows up after a real X click, not on page changes. */
const openWindows = new Set<string>()
let closedByUser = false

function announce() {
    window.dispatchEvent(new Event(CHANGE_EVENT))
}

export function windowsState() {
    return { openCount: openWindows.size, closedByUser }
}

export function onWindowsChange(fn: () => void) {
    window.addEventListener(CHANGE_EVENT, fn)
    return () => window.removeEventListener(CHANGE_EVENT, fn)
}

/* Open/closed state for a desktop window. Closed windows come back when
   reopenWindows() is called, e.g. from a sidebar icon for the current page. */
export function useWindowOpen() {
    const id = useId()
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

    useEffect(() => {
        if (open) openWindows.add(id)
        else openWindows.delete(id)
        announce()
        return () => {
            openWindows.delete(id)
        }
    }, [open, id])

    const close = useCallback(() => {
        const a = audioRef.current
        if (a) {
            a.currentTime = 0
            a.play().catch(() => {})
        }
        closedByUser = true
        setOpen(false)
    }, [])

    return { open, close }
}

export function reopenWindows() {
    closedByUser = false
    window.dispatchEvent(new Event(REOPEN_EVENT))
}

/* Hide the prompt without reopening anything. */
export function dismissClosedPrompt() {
    closedByUser = false
    announce()
}
