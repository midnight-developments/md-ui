import * as React from "react"
import { cn, formatFileSize, getFileExtensionFromName } from "@/lib/utils"
import { FileIcon } from "@/components/ui/file-icon"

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
            className={cn(
                "p-2.5 flex items-center gap-3 bg-white/5 inset-ring inset-ring-border rounded-lg",
                className
            )}
            {...props}
        />
    )
}

function AttachmentMedia({
    className,
    variant = "icon",
    file,
    children,
    ...props
}: React.ComponentProps<"div"> & {
    variant?: "icon" | "image"
    file?: File
}) {
    const content =
        children ??
        (variant === "icon" ? (
            <FileIcon extension={getFileExtensionFromName(file?.name)} />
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
            className={cn("mr-auto flex flex-col gap-0.25", className)}
            {...props}
        />
    )
}

function AttachmentTitle({
    className,
    file,
    children,
    ...props
}: React.ComponentProps<"span"> & {
    file?: File
}) {
    return (
        <span
            data-slot="attachment-title"
            className={cn("text-base font-medium", className)}
            {...props}
        >
            {children ?? file?.name}
        </span>
    )
}

function AttachmentDescription({
    className,
    file,
    children,
    ...props
}: React.ComponentProps<"span"> & {
    file?: File
}) {
    return (
        <span
            data-slot="attachment-description"
            className={cn("text-sm text-muted", className)}
            {...props}
        >
            {children ?? (file ? `${getFileExtensionFromName(file.name)} · ${formatFileSize(file.size)}` : null)}
        </span>
    )
}

function AttachmentActions({
    className,
    ...props
}: React.ComponentProps<"div">) {
    return (
        <div
            data-slot="attachment-actions"
            className={cn("flex items-center justify-center w-6 h-6", className)}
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
            className={cn(
                "inline-flex items-center justify-center cursor-pointer text-muted hover:text-foreground [&_svg]:size-4",
                className
            )}
            {...props}
        />
    )
}

export {
    Attachment,
    AttachmentMedia,
    AttachmentContent,
    AttachmentTitle,
    AttachmentDescription,
    AttachmentActions,
    AttachmentAction,
}

