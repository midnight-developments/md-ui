"use client"

import * as React from "react"
import { XIcon } from "lucide-react"
import {
    Popup,
    PopupContent,
    PopupPreview,
    PopupDetails,
    PopupTitle,
    PopupDescription,
    PopupKeyboardInteractions,
    PopupApiReference,
    type PopupProps,
} from "@/components/showcase/popup"
import {
    FileUpload,
    FileUploadDropzone,
    FileUploadIcon,
    FileUploadTitle,
    FileUploadDescription,
    FileUploadMeta,
    type FileRejection,
} from "@/components/ui/file-upload"
import { formatFileSize } from "@/lib/utils"
import {
    Attachment,
    AttachmentAction,
    AttachmentActions,
    AttachmentContent,
    AttachmentDescription,
    AttachmentMedia,
    AttachmentTitle,
} from "@/components/ui/attatchment"
import { Spinner } from "@/components/ui/spinner"
import { KbdEnter, KbdGroup, KbdSpace } from "@/components/ui/kbd"

const MAX_FILES = 5
const MAX_SIZE_BYTES = 5 * 1024 * 1024
const ACCEPTED_TYPES = "image/*,.pdf,.txt,.md,.ts,.tsx,.json"

interface UploadItem {
    id: string
    file: File
    state: "uploading" | "done"
    progress: number
    previewUrl?: string
}

function createInitialItems(): UploadItem[] {
    return [
        {
            id: "sample-1",
            file: new File([new Uint8Array(18 * 1024)], "design-tokens.json", {
                type: "application/json",
            }),
            state: "done",
            progress: 100,
        },
        {
            id: "sample-2",
            file: new File([new Uint8Array(420 * 1024)], "component-spec.pdf", {
                type: "application/pdf",
            }),
            state: "done",
            progress: 100,
        },
    ]
}

function getFileTypeLabel(file: File): string {
    const ext = file.name.split(".").pop()?.toUpperCase()
    if (ext && ext.length <= 5 && ext !== file.name.toUpperCase()) {
        return ext
    }
    if (file.type) {
        return file.type.split("/").pop()?.toUpperCase() ?? "FILE"
    }
    return "FILE"
}

export function FileUploadPopup({ open, onOpenChange }: PopupProps) {
    const [items, setItems] = React.useState<UploadItem[]>(() => createInitialItems())
    const [errorMessage, setErrorMessage] = React.useState<string | null>(null)
    const timersRef = React.useRef<Map<string, number>>(new Map())
    const urlsRef = React.useRef<Set<string>>(new Set())

    const files = React.useMemo(() => items.map((item) => item.file), [items])

    React.useEffect(() => {
        const timers = timersRef.current
        const urls = urlsRef.current
        return () => {
            timers.forEach((timerId) => window.clearInterval(timerId))
            timers.clear()
            urls.forEach((url) => URL.revokeObjectURL(url))
            urls.clear()
        }
    }, [])

    const handleFilesAccepted = React.useCallback((accepted: File[]) => {
        setErrorMessage(null)

        const newItems: UploadItem[] = accepted.map((file, index) => {
            const id = `${Date.now()}-${index}-${Math.random().toString(36).slice(2, 7)}`
            const previewUrl = file.type.startsWith("image/")
                ? URL.createObjectURL(file)
                : undefined

            if (previewUrl) {
                urlsRef.current.add(previewUrl)
            }

            return {
                id,
                file,
                state: "uploading",
                progress: 18,
                previewUrl,
            }
        })

        setItems((prev) => [...prev, ...newItems])

        for (const item of newItems) {
            const timerId = window.setInterval(() => {
                setItems((prev) =>
                    prev.map((entry) => {
                        if (entry.id !== item.id) return entry
                        const nextProgress = Math.min(100, entry.progress + 28)
                        if (nextProgress >= 100) {
                            const activeTimer = timersRef.current.get(item.id)
                            if (activeTimer !== undefined) {
                                window.clearInterval(activeTimer)
                                timersRef.current.delete(item.id)
                            }
                            return { ...entry, progress: 100, state: "done" }
                        }
                        return { ...entry, progress: nextProgress }
                    })
                )
            }, 180)

            timersRef.current.set(item.id, timerId)
        }
    }, [])

    const handleFilesRejected = React.useCallback((rejections: FileRejection[]) => {
        if (rejections.length > 0) {
            setErrorMessage(rejections[0].message)
        }
    }, [])

    const handleRemoveItem = React.useCallback((id: string) => {
        const timerId = timersRef.current.get(id)
        if (timerId !== undefined) {
            window.clearInterval(timerId)
            timersRef.current.delete(id)
        }

        setItems((prev) => {
            const target = prev.find((item) => item.id === id)
            if (target?.previewUrl) {
                URL.revokeObjectURL(target.previewUrl)
                urlsRef.current.delete(target.previewUrl)
            }
            return prev.filter((item) => item.id !== id)
        })
        setErrorMessage(null)
    }, [])

    const handleClearAll = React.useCallback(() => {
        timersRef.current.forEach((timerId) => window.clearInterval(timerId))
        timersRef.current.clear()
        urlsRef.current.forEach((url) => URL.revokeObjectURL(url))
        urlsRef.current.clear()
        setItems([])
        setErrorMessage(null)
    }, [])

    return (
        <Popup open={open} onOpenChange={onOpenChange}>
            <PopupContent>
                <PopupPreview
                    sourcePath="src/components/ui/file-upload.tsx"
                    previewPath="src/components/showcase/popups/file-upload-popup.tsx"
                >
                    <div className="flex flex-col gap-18 w-full max-w-md py-2">
                        <div className="flex flex-col gap-3">
                            <h3 className="text-lg text-muted leading-none">
                                Upload &amp; Attachments
                            </h3>

                            <FileUpload
                                accept={ACCEPTED_TYPES}
                                multiple
                                maxFiles={MAX_FILES}
                                maxSize={MAX_SIZE_BYTES}
                                files={files}
                                invalid={Boolean(errorMessage)}
                                onFilesAccepted={handleFilesAccepted}
                                onFilesRejected={handleFilesRejected}
                            >
                                <FileUploadDropzone>
                                    <FileUploadIcon />
                                    <FileUploadTitle>
                                        Drop files here or click to browse
                                    </FileUploadTitle>
                                    <FileUploadDescription>
                                        PNG, JPG, WebP, PDF, TXT, MD, TS, or JSON
                                    </FileUploadDescription>
                                    <FileUploadMeta>
                                        Up to {MAX_FILES} files · Max {formatFileSize(MAX_SIZE_BYTES)} each
                                    </FileUploadMeta>
                                </FileUploadDropzone>

                                {errorMessage && (
                                    <p
                                        role="alert"
                                        className="text-sm text-destructive leading-snug"
                                    >
                                        {errorMessage}
                                    </p>
                                )}

                                {items.length > 0 && (
                                    <div className="flex flex-col gap-2 pt-1">
                                        <div className="flex items-center justify-between text-xs text-muted px-0.5">
                                            <span>
                                                {items.length} / {MAX_FILES} files
                                            </span>
                                            <button
                                                type="button"
                                                onClick={handleClearAll}
                                                className="cursor-pointer text-muted hover:text-foreground transition-colors"
                                            >
                                                Clear all
                                            </button>
                                        </div>

                                        <div className="flex flex-col gap-2">
                                            {items.map((item) => {
                                                const isUploading = item.state === "uploading"
                                                const isImage = Boolean(item.previewUrl)

                                                return (
                                                    <Attachment
                                                        key={item.id}
                                                        state={item.state}
                                                        className="w-full"
                                                    >
                                                        <AttachmentMedia
                                                            variant={isImage && !isUploading ? "image" : "icon"}
                                                            file={item.file}
                                                        >
                                                            {isUploading ? (
                                                                <Spinner />
                                                            ) : item.previewUrl ? (
                                                                <img
                                                                    src={item.previewUrl}
                                                                    alt={item.file.name}
                                                                />
                                                            ) : null}
                                                        </AttachmentMedia>

                                                        <AttachmentContent>
                                                            <AttachmentTitle>
                                                                {item.file.name}
                                                            </AttachmentTitle>
                                                            <AttachmentDescription>
                                                                {isUploading
                                                                    ? `Uploading · ${item.progress}%`
                                                                    : `${getFileTypeLabel(item.file)} · ${formatFileSize(item.file.size)}`}
                                                            </AttachmentDescription>
                                                        </AttachmentContent>

                                                        <AttachmentActions>
                                                            <AttachmentAction
                                                                aria-label={
                                                                    isUploading
                                                                        ? `Cancel ${item.file.name}`
                                                                        : `Remove ${item.file.name}`
                                                                }
                                                                onClick={() => handleRemoveItem(item.id)}
                                                            >
                                                                <XIcon />
                                                            </AttachmentAction>
                                                        </AttachmentActions>
                                                    </Attachment>
                                                )
                                            })}
                                        </div>
                                    </div>
                                )}
                            </FileUpload>
                        </div>

                        <div className="flex flex-col gap-3">
                            <h3 className="text-lg text-muted leading-none">
                                Disabled
                            </h3>
                            <FileUpload disabled>
                                <FileUploadDropzone className="py-6">
                                    <FileUploadIcon />
                                    <FileUploadTitle>Uploads disabled</FileUploadTitle>
                                    <FileUploadDescription>
                                        PNG, JPG, or PDF
                                    </FileUploadDescription>
                                    <FileUploadMeta>
                                        Up to 5 files · Max 5 MB each
                                    </FileUploadMeta>
                                </FileUploadDropzone>
                            </FileUpload>
                        </div>
                    </div>
                </PopupPreview>

                <PopupDetails>
                    <PopupTitle>File Upload</PopupTitle>
                    <PopupDescription>
                        Drag-and-drop and click-to-browse file uploader with type, size, and count validation—paired directly with Attachment items for previews and removal.
                    </PopupDescription>

                    <PopupApiReference
                        variants={[
                            {
                                value: "upload",
                                label: "FileUpload",
                                nodes: [
                                    {
                                        component: "FileUpload",
                                        props: [
                                            {
                                                prop: "accept",
                                                type: "string",
                                                description: "Comma-separated MIME types, wildcards (image/*), or extensions (.pdf).",
                                            },
                                            {
                                                prop: "multiple",
                                                type: "boolean",
                                                default: "true",
                                                description: "Allows selecting or dropping multiple files.",
                                            },
                                            {
                                                prop: "maxFiles",
                                                type: "number",
                                                description: "Maximum total number of accepted files.",
                                            },
                                            {
                                                prop: "maxSize",
                                                type: "number",
                                                description: "Maximum file size in bytes.",
                                            },
                                            {
                                                prop: "files",
                                                type: "File[]",
                                                description: "Controlled list of uploaded files.",
                                            },
                                            {
                                                prop: "onFilesAccepted",
                                                type: "(files: File[]) => void",
                                                description: "Callback fired with newly validated files.",
                                            },
                                            {
                                                prop: "onFilesRejected",
                                                type: "(rejections: FileRejection[]) => void",
                                                description: "Callback fired when files fail type, size, or count rules.",
                                            },
                                            {
                                                prop: "disabled",
                                                type: "boolean",
                                                default: "false",
                                                description: "Disables clicking, keyboard triggers, and drag-and-drop.",
                                            },
                                        ],
                                        children: [
                                            {
                                                component: "FileUploadDropzone",
                                                children: [
                                                    { component: "FileUploadIcon" },
                                                    { component: "FileUploadTitle", text: "Drop files here or click to browse" },
                                                    { component: "FileUploadDescription", text: "PNG, JPG, or PDF" },
                                                    { component: "FileUploadMeta", text: "Up to 5 files · Max 5 MB each" },
                                                ],
                                            },
                                        ],
                                    },
                                ],
                            },
                            {
                                value: "attachment",
                                label: "With Attachment",
                                nodes: [
                                    {
                                        component: "Attachment",
                                        props: [
                                            {
                                                prop: "state",
                                                type: '"idle" | "uploading" | "processing" | "error" | "done"',
                                                default: '"done"',
                                                description: "Visual upload state of the attachment row.",
                                            },
                                            {
                                                prop: "size",
                                                type: '"default" | "sm" | "xs"',
                                                default: '"default"',
                                                description: "Controls padding, gap, and media dimensions.",
                                            },
                                            {
                                                prop: "orientation",
                                                type: '"horizontal" | "vertical"',
                                                default: '"horizontal"',
                                                description: "Switches between inline row and compact tile layout.",
                                            },
                                        ],
                                        children: [
                                            {
                                                component: "AttachmentMedia",
                                                props: [
                                                    {
                                                        prop: "variant",
                                                        type: '"icon" | "image"',
                                                        default: '"icon"',
                                                        description: "Renders either a file icon container or an image thumbnail.",
                                                    },
                                                    {
                                                        prop: "file",
                                                        type: "File",
                                                        description: "Automatically resolves a matching file icon when children are omitted.",
                                                    },
                                                    {
                                                        prop: "fileName",
                                                        type: "string",
                                                        description: "Resolves a file icon from a filename extension when no File object is available.",
                                                    },
                                                ],
                                            },
                                            {
                                                component: "AttachmentContent",
                                                children: [
                                                    { component: "AttachmentTitle", text: "design-tokens.json" },
                                                    { component: "AttachmentDescription", text: "JSON · 18 KB" },
                                                ],
                                            },
                                            {
                                                component: "AttachmentActions",
                                                children: [
                                                    { component: "AttachmentAction", text: "<XIcon />" },
                                                ],
                                            },
                                        ],
                                    },
                                ],
                            },
                        ]}
                    />

                    <PopupKeyboardInteractions
                        items={[
                            {
                                keys: <KbdGroup separator="or"><KbdEnter /><KbdSpace /></KbdGroup>,
                                description: "Opens the native file browser when the dropzone is focused.",
                            },
                        ]}
                    />
                </PopupDetails>
            </PopupContent>
        </Popup>
    )
}
