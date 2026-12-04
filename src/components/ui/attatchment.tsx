import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cn } from "@/lib/utils"

type FileBadgeTone = "destructive" | "accent" | "success" | "warning" | "info" | "slate"

const FILE_BADGE_FILL: Record<FileBadgeTone, string> = {
    destructive: "color-mix(in srgb, var(--color-destructive) 55%, rgb(135, 24, 34))",
    accent: "color-mix(in srgb, var(--color-accent) 85%, black)",
    success: "color-mix(in srgb, var(--color-success) 45%, rgb(16, 110, 75))",
    warning: "color-mix(in srgb, var(--color-warning) 55%, rgb(155, 98, 12))",
    info: "color-mix(in srgb, var(--color-syntax) 75%, rgb(25, 70, 140))",
    slate: "color-mix(in srgb, var(--color-slate) 35%, rgb(46, 52, 62))",
}

const EXTENSION_ALIASES: Record<string, string> = {
    jpeg: "jpg",
    markdown: "md",
    yaml: "yml",
    python: "py",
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
    mov: "info",
    mp3: "info",
    wav: "info",
    psd: "info",
    xml: "info",
    iso: "info",
}

function getFileExtension(file?: File, fileName?: string): string {
    const name = (file?.name ?? fileName ?? "").trim().toLowerCase()
    const rawExt = name.includes(".") ? name.split(".").pop() ?? "" : ""
    const normalized = EXTENSION_ALIASES[rawExt] ?? rawExt
    return normalized ? normalized.slice(0, 4).toUpperCase() : "FILE"
}

function AttachmentFileIcon({
    file,
    fileName,
    extension,
    className,
    ...props
}: React.ComponentProps<"svg"> & {
    file?: File
    fileName?: string
    extension?: string
}) {
    const label = (extension?.trim().slice(0, 4) || getFileExtension(file, fileName)).toUpperCase()
    const tone = EXTENSION_TONE[label.toLowerCase()] ?? "slate"
    const badgeFill = FILE_BADGE_FILL[tone]

    return (
        <svg
            data-slot="attachment-file-icon"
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

function Attachment({
    className,
    state = "done",
    size = "default",
    orientation = "horizontal",
    ...props
}: React.ComponentProps<"div"> & {
    state?: "idle" | "uploading" | "processing" | "error" | "done"
    size?: "default" | "sm" | "xs"
    orientation?: "horizontal" | "vertical"
}) {
    return (
        <div
            data-slot="attachment"
            data-state={state}
            data-size={size}
            data-orientation={orientation}
            className={cn(className, "p-2.5 flex items-center gap-3 bg-white/5 inset-ring inset-ring-border rounded-lg")}
            {...props}
        />
    )
}

function AttachmentMedia({
    className,
    variant = "icon",
    file,
    fileName,
    children,
    ...props
}: React.ComponentProps<"div"> & {
    variant?: "icon" | "image"
    file?: File
    fileName?: string
}) {
    const content =
        children ??
        (variant === "icon" ? (
            <AttachmentFileIcon file={file} fileName={fileName} />
        ) : null)

    return (
        <div
            data-slot="attachment-media"
            data-variant={variant}
            className={cn(
                "flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-md [&>img]:size-full [&>img]:object-cover",
                className
            )}
            {...props}
        >
            {content}
        </div>
    )
}

function AttachmentContent({
    className,
    ...props
}: React.ComponentProps<"div">) {
    return (
        <div
            data-slot="attachment-content"
            className={cn(className, "mr-auto flex flex-col gap-0.25")}
            {...props}
        />
    )
}

function AttachmentTitle({
    className,
    ...props
}: React.ComponentProps<"span">) {
    return (
        <span
            data-slot="attachment-title"
            className={cn(className, "text-base font-medium")}
            {...props}
        />
    )
}

function AttachmentDescription({
    className,
    ...props
}: React.ComponentProps<"span">) {
    return (
        <span
            data-slot="attachment-description"
            className={cn(className, "text-sm text-muted ")}
            {...props}
        />
    )
}

function AttachmentActions({
    className,
    ...props
}: React.ComponentProps<"div">) {
    return (
        <div
            data-slot="attachment-actions"
            className={cn(className, "flex items-center justify-center w-6 h-6")}
            {...props}
        />
    )
}

function AttachmentAction({
    className,
    type = "button",
    ...props
}: React.ComponentProps<"button">) {
    return (
        <button
            data-slot="attachment-action"
            type={type}
            className={cn(className, "inline-flex items-center justify-center cursor-pointer text-muted hover:text-foreground [&_svg]:size-4")}
            {...props}
        />
    )
}

function AttachmentTrigger({
    className,
    render,
    type,
    ...props
}: useRender.ComponentProps<"button">) {
    return useRender({
        defaultTagName: "button",
        props: mergeProps<"button">(
            {
                type: render ? type : (type ?? "button"),
                className: cn(className),
            },
            props
        ),
        render,
        state: {
            slot: "attachment-trigger",
        },
    })
}

function AttachmentGroup({ className, ...props }: React.ComponentProps<"div">) {
    return (
        <div
            data-slot="attachment-group"
            className={cn(className)}
            {...props}
        />
    )
}

export {
    Attachment,
    AttachmentGroup,
    AttachmentMedia,
    AttachmentFileIcon,
    AttachmentContent,
    AttachmentTitle,
    AttachmentDescription,
    AttachmentActions,
    AttachmentAction,
    AttachmentTrigger,
}
