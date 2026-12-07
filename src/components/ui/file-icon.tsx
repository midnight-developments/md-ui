import * as React from "react"
import { cn } from "@/lib/utils"

export type FileBadgeTone = "destructive" | "accent" | "success" | "warning" | "info" | "slate"

const FILE_BADGE_FILL: Record<FileBadgeTone, string> = {
    destructive: "color-mix(in srgb, var(--color-destructive) 55%, rgb(135, 24, 34))",
    accent: "color-mix(in srgb, var(--color-accent) 85%, black)",
    success: "color-mix(in srgb, var(--color-success) 45%, rgb(16, 110, 75))",
    warning: "color-mix(in srgb, var(--color-warning) 55%, rgb(155, 98, 12))",
    info: "color-mix(in srgb, var(--color-syntax) 75%, rgb(25, 70, 140))",
    slate: "color-mix(in srgb, var(--color-slate) 35%, rgb(46, 52, 62))",
}

const EXTENSION_TONE: Record<string, FileBadgeTone> = {
    pdf: "destructive",
    ppt: "destructive",
    pptx: "destructive",
    sql: "destructive",
    avi: "destructive",
    aac: "destructive",
    png: "accent",
    gif: "accent",
    webp: "accent",
    avif: "accent",
    tif: "accent",
    tiff: "accent",
    fig: "accent",
    indd: "accent",
    xls: "success",
    xlsx: "success",
    csv: "success",
    zip: "success",
    tar: "success",
    gz: "success",
    rar: "success",
    "7z": "success",
    html: "success",
    bmp: "success",
    js: "warning",
    jsx: "warning",
    mjs: "warning",
    json: "warning",
    svg: "warning",
    mp4: "warning",
    mpg: "warning",
    flv: "warning",
    ai: "warning",
    eps: "warning",
    ts: "info",
    tsx: "info",
    doc: "info",
    docx: "info",
    jpg: "info",
    jpeg: "info",
    mov: "info",
    mp3: "info",
    wav: "info",
    psd: "info",
    xml: "info",
    iso: "info",
}

export interface FileIconProps extends React.ComponentProps<"svg"> {
    extension?: string
}

function FileIcon({
    extension = "FILE",
    className,
    ...props
}: FileIconProps) {
    const label = (extension.trim() || "FILE").slice(0, 4).toUpperCase()
    const tone = EXTENSION_TONE[label.toLowerCase()] ?? "slate"
    const badgeFill = FILE_BADGE_FILL[tone]

    return (
        <svg
            data-slot="file-icon"
            width={36}
            height={36}
            viewBox="0 0 40 40"
            fill="none"
            aria-hidden="true"
            className={cn(className)}
            {...props}
        >
            <path
                d="M11 3H25L34 12V34A3 3 0 0 1 31 37H11A3 3 0 0 1 8 34V6A3 3 0 0 1 11 3Z"
                fill="rgba(255, 255, 255, 0.1)"
                stroke="rgba(255, 255, 255, 0.12)"
                strokeWidth="1"
            />
            <path
                d="M25 3V10A2 2 0 0 0 27 12H34L25 3Z"
                fill="rgba(255, 255, 255, 0.18)"
            />
            <rect
                x="3"
                y="18"
                width="26"
                height="12"
                rx="3"
                fill={badgeFill}
            />
            <text
                x="16"
                y="24.3"
                textAnchor="middle"
                dominantBaseline="central"
                fill="#ffffff"
                fontSize={label.length >= 4 ? "7.5" : "8.5"}
                fontWeight="700"
                letterSpacing="0.03em"
                style={{ fontFamily: "var(--font-sans), sans-serif" }}
            >
                {label}
            </text>
        </svg>
    )
}

export { FileIcon }
