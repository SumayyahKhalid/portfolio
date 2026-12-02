"use client"

import { useCallback, useEffect, useRef } from "react"

/* Same click as SoundLink, for buttons that don't navigate. */
export function useClickSound() {
    const audioRef = useRef<HTMLAudioElement | null>(null)

    useEffect(() => {
        const a = new Audio("/click.mp3")
        a.volume = 0.5
        a.preload = "auto"
        a.load()
        audioRef.current = a
    }, [])

    return useCallback(() => {
        const a = audioRef.current
        if (!a) return
        a.currentTime = 0
        a.play().catch(() => {})
    }, [])
}
