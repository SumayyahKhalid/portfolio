"use client"

import Image from "next/image"
import { X } from "lucide-react"
import { useWindowOpen } from "./useWindowOpen"

type Props = {
    title: React.ReactNode
    icon?: string
    children: React.ReactNode
    className?: string
    titleSize?: "sm" | "lg"
    fullHeight?: boolean
}

export default function DesktopWindow({
    title,
    icon,
    children,
    className = "",
    titleSize = "lg",
    fullHeight = false,
}: Props) {
    const { open, close } = useWindowOpen()

    if (!open) return null

    return (
        <div
            className={`relative z-10 flex flex-col ${className}`}
            style={{
                background: "#f8f3cf",
                border: "1px solid #000000",
                borderRadius: 10,
                overflow: "hidden",
            }}
        >
            <div
                className="flex shrink-0 items-center justify-between gap-3 px-4 py-2.5"
                style={{ borderBottom: "1px solid #000000" }}
            >
                <div className="flex items-center gap-3">
                    {icon && <Image src={icon} alt="" width={34} height={34} />}
                    <span
                        className={
                            titleSize === "lg"
                                ? "text-[12px] md:text-[16px]"
                                : "text-[10px] md:text-[12px]"
                        }
                        style={{
                            fontFamily: "var(--font-inconsolata)",
                            fontWeight: 700,
                            lineHeight: "1.2em",
                            color: "#000000",
                        }}
                    >
                        {title}
                    </span>
                </div>

                <button
                    type="button"
                    onClick={close}
                    aria-label="Close window"
                    className="-m-1 shrink-0 rounded-[4px] p-1 text-black transition-colors duration-200 hover:bg-[#DAD0B5]"
                >
                    <X size={titleSize === "lg" ? 18 : 12} strokeWidth={2.5} />
                </button>
            </div>

            <div
                className={
                    fullHeight
                        ? "min-h-0 flex-1 overflow-y-auto px-4 pb-6 md:px-6"
                        : "px-5 py-4"
                }
            >
                {children}
            </div>
        </div>
    )
}