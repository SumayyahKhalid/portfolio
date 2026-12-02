"use client"

import Image from "next/image"
import { useEffect, useState } from "react"
import { onWindowsChange, reopenWindows, windowsState } from "./useWindowOpen"
import { useClickSound } from "./useClickSound"

const mono = "var(--font-inconsolata)"

/* Pops up when every window on the page has been X'd out.
   Saying no gets a second popup, and that one only has one way out. */
export default function AllClosedPrompt() {
    const [show, setShow] = useState(false)
    const [stage, setStage] = useState<"ask" | "scold">("ask")
    const click = useClickSound()

    useEffect(() => {
        const check = () => {
            const { openCount, closedByUser } = windowsState()
            const allClosed = openCount === 0 && closedByUser
            setShow(allClosed)
            if (!allClosed) setStage("ask")
        }
        return onWindowsChange(check)
    }, [])

    if (!show) return null

    const bringBack = () => {
        click()
        reopenWindows()
    }

    return (
        <div className="fixed inset-0 z-40 flex items-center justify-center px-4">
            <div className="relative w-full max-w-[360px]">
                {/* same soot sprite that rolls across the Connect card */}
                <Image
                    src="/blackspikey.svg"
                    alt=""
                    width={416}
                    height={488}
                    className="absolute left-[50%] top-[-35px] z-20 h-auto w-[10%] animate-patrol-card"
                />
                <div
                    role="dialog"
                    aria-label="All windows closed"
                    className="relative z-10 w-full"
                    style={{
                        background: "#f8f3cf",
                        border: "1px solid #000000",
                        borderRadius: 10,
                        overflow: "hidden",
                    }}
                >
                    <div
                        className="px-4 py-2.5"
                        style={{ borderBottom: "1px solid #000000" }}
                    >
                        <p
                            className="text-[12px] font-bold md:text-[14px]"
                            style={{ fontFamily: mono, color: "#000000" }}
                        >
                            {stage === "ask" ? "uh oh" : "hmph"}
                        </p>
                    </div>

                    <div className="px-5 py-5">
                        <p
                            className="text-[16px] leading-[1.5]"
                            style={{ fontFamily: mono, color: "#000000" }}
                        >
                            {stage === "ask" ? (
                                <>
                                    Hey...why&apos;d you exit out of everything? do you
                                    want to go back?
                                </>
                            ) : (
                                <>Okay stop being mean and check out my stuff!</>
                            )}
                        </p>

                        <div className="mt-5 flex flex-wrap gap-3">
                            {stage === "ask" ? (
                                <>
                                    <button
                                        type="button"
                                        onClick={bringBack}
                                        className="rounded-[8px] px-4 py-2 text-[14px] transition-transform duration-200 hover:scale-105 active:scale-95"
                                        style={{
                                            fontFamily: mono,
                                            background: "#000000",
                                            color: "#f8f3cf",
                                        }}
                                    >
                                        yes, bring them back.
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            click()
                                            setStage("scold")
                                        }}
                                        className="rounded-[8px] px-4 py-2 text-[14px] transition-transform duration-200 hover:scale-105 active:scale-95"
                                        style={{
                                            fontFamily: mono,
                                            border: "1px solid #000000",
                                            color: "#000000",
                                        }}
                                    >
                                        no, i&apos;m just looking.
                                    </button>
                                </>
                            ) : (
                                <button
                                    type="button"
                                    onClick={bringBack}
                                    className="rounded-[8px] px-4 py-2 text-[14px] transition-transform duration-200 hover:scale-105 active:scale-95"
                                    style={{
                                        fontFamily: mono,
                                        background: "#000000",
                                        color: "#f8f3cf",
                                    }}
                                >
                                    Okay sorry, I will stop being annoying.
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
