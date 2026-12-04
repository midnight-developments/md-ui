"use client"

import * as React from "react"
import { UploadIcon } from "lucide-react"
import { cn, formatFileSize } from "@/lib/utils"

export type FileRejectionCode =
    | "file-invalid-type"
    | "file-too-large"
    | "too-many-files"

export interface FileRejection {
    file: File
    code: FileRejectionCode
    message: string
}

function matchesAccept(file: File, accept?: string): boolean {
    if (!accept) return true
    const acceptedTypes = accept
        .split(",")
        .map((type) => type.trim().toLowerCase())
        .filter(Boolean)

    if (acceptedTypes.length === 0) return true

    const fileName = file.name.toLowerCase()
    const mimeType = file.type.toLowerCase()

    return acceptedTypes.some((pattern) => {
        if (pattern === "*" || pattern === "*/*") return true
        if (pattern.startsWith(".")) return fileName.endsWith(pattern)
        if (pattern.endsWith("/*")) {
            const baseType = pattern.slice(0, -1)
            return mimeType.startsWith(baseType)
        }
        return mimeType === pattern
    })
}

interface FileUploadContextValue {
    files: File[]
    isDragging: boolean
    setIsDragging: React.Dispatch<React.SetStateAction<boolean>>
    disabled: boolean
    invalid: boolean
    accept?: string
    multiple: boolean
    maxFiles?: number
    maxSize?: number
    openFileDialog: () => void
    addFiles: (incoming: FileList | File[]) => void
    removeFile: (fileOrIndex: File | number) => void
    clearFiles: () => void
}

const FileUploadContext = React.createContext<FileUploadContextValue | null>(null)

function useFileUpload() {
    const context = React.useContext(FileUploadContext)
    if (!context) {
        throw new Error("FileUpload components must be used within <FileUpload>")
    }
    return context
}

export interface FileUploadProps extends React.ComponentProps<"div"> {
    files?: File[]
    defaultFiles?: File[]
    onFilesChange?: (files: File[]) => void
    onFilesAccepted?: (files: File[]) => void
    onFilesRejected?: (rejections: FileRejection[]) => void
    accept?: string
    multiple?: boolean
    maxFiles?: number
    maxSize?: number
    disabled?: boolean
    invalid?: boolean
    name?: string
}

function FileUpload({
    files: controlledFiles,
    defaultFiles = [],
    onFilesChange,
    onFilesAccepted,
    onFilesRejected,
    accept,
    multiple = true,
    maxFiles,
    maxSize,
    disabled = false,
    invalid = false,
    name,
    className,
    children,
    ...props
}: FileUploadProps) {
    const inputRef = React.useRef<HTMLInputElement>(null)
    const [uncontrolledFiles, setUncontrolledFiles] = React.useState<File[]>(defaultFiles)
    const [isDragging, setIsDragging] = React.useState(false)

    const isControlled = controlledFiles !== undefined
    const files = isControlled ? controlledFiles : uncontrolledFiles

    const updateFiles = React.useCallback(
        (nextFiles: File[]) => {
            if (!isControlled) {
                setUncontrolledFiles(nextFiles)
            }
            onFilesChange?.(nextFiles)
        },
        [isControlled, onFilesChange]
    )

    const openFileDialog = React.useCallback(() => {
        if (disabled) return
        inputRef.current?.click()
    }, [disabled])

    const addFiles = React.useCallback(
        (incoming: FileList | File[]) => {
            if (disabled) return

            const candidates = Array.from(incoming)
            if (candidates.length === 0) return

            const accepted: File[] = []
            const rejections: FileRejection[] = []

            const effectiveLimit = multiple ? maxFiles : 1
            const baseFiles = multiple ? files : []

            for (const file of candidates) {
                if (!matchesAccept(file, accept)) {
                    rejections.push({
                        file,
                        code: "file-invalid-type",
                        message: `${file.name} is not an accepted file type.`,
                    })
                    continue
                }

                if (maxSize !== undefined && file.size > maxSize) {
                    rejections.push({
                        file,
                        code: "file-too-large",
                        message: `${file.name} exceeds the ${formatFileSize(maxSize)} limit.`,
                    })
                    continue
                }

                if (
                    effectiveLimit !== undefined &&
                    baseFiles.length + accepted.length >= effectiveLimit
                ) {
                    rejections.push({
                        file,
                        code: "too-many-files",
                        message:
                            effectiveLimit === 1
                                ? "Only 1 file can be uploaded at a time."
                                : `You can upload up to ${effectiveLimit} files.`,
                    })
                    continue
                }

                accepted.push(file)
            }

            if (rejections.length > 0) {
                onFilesRejected?.(rejections)
            }

            if (accepted.length > 0) {
                const nextFiles = multiple ? [...files, ...accepted] : accepted.slice(0, 1)
                updateFiles(nextFiles)
                onFilesAccepted?.(accepted)
            }
        },
        [
            accept,
            disabled,
            files,
            maxFiles,
            maxSize,
            multiple,
            onFilesAccepted,
            onFilesRejected,
            updateFiles,
        ]
    )

    const removeFile = React.useCallback(
        (fileOrIndex: File | number) => {
            const nextFiles =
                typeof fileOrIndex === "number"
                    ? files.filter((_, index) => index !== fileOrIndex)
                    : files.filter((item) => item !== fileOrIndex)
            updateFiles(nextFiles)
        },
        [files, updateFiles]
    )

    const clearFiles = React.useCallback(() => {
        updateFiles([])
    }, [updateFiles])

    const handleInputChange = React.useCallback(
        (event: React.ChangeEvent<HTMLInputElement>) => {
            if (event.target.files) {
                addFiles(event.target.files)
            }
            event.target.value = ""
        },
        [addFiles]
    )

    const contextValue = React.useMemo<FileUploadContextValue>(
        () => ({
            files,
            isDragging,
            setIsDragging,
            disabled,
            invalid,
            accept,
            multiple,
            maxFiles,
            maxSize,
            openFileDialog,
            addFiles,
            removeFile,
            clearFiles,
        }),
        [
            files,
            isDragging,
            disabled,
            invalid,
            accept,
            multiple,
            maxFiles,
            maxSize,
            openFileDialog,
            addFiles,
            removeFile,
            clearFiles,
        ]
    )

    return (
        <FileUploadContext.Provider value={contextValue}>
            <div
                data-slot="file-upload"
                data-dragging={isDragging ? "" : undefined}
                data-disabled={disabled ? "" : undefined}
                data-invalid={invalid ? "" : undefined}
                className={cn("flex w-full flex-col gap-3", className)}
                {...props}
            >
                <input
                    ref={inputRef}
                    type="file"
                    name={name}
                    accept={accept}
                    multiple={multiple}
                    disabled={disabled}
                    tabIndex={-1}
                    aria-hidden="true"
                    className="sr-only"
                    onChange={handleInputChange}
                />
                {children}
            </div>
        </FileUploadContext.Provider>
    )
}

function FileUploadDropzone({
    className,
    children,
    onClick,
    onKeyDown,
    onDragEnter,
    onDragOver,
    onDragLeave,
    onDrop,
    ...props
}: React.ComponentProps<"div">) {
    const {
        isDragging,
        setIsDragging,
        disabled,
        invalid,
        openFileDialog,
        addFiles,
    } = useFileUpload()

    const dragDepthRef = React.useRef(0)

    const handleClick = (event: React.MouseEvent<HTMLDivElement>) => {
        onClick?.(event)
        if (event.defaultPrevented || disabled) return
        openFileDialog()
    }

    const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
        onKeyDown?.(event)
        if (event.defaultPrevented || disabled) return
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault()
            openFileDialog()
        }
    }

    const handleDragEnter = (event: React.DragEvent<HTMLDivElement>) => {
        onDragEnter?.(event)
        if (disabled) return
        event.preventDefault()
        event.stopPropagation()
        dragDepthRef.current += 1
        if (event.dataTransfer.items && event.dataTransfer.items.length > 0) {
            setIsDragging(true)
        }
    }

    const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
        onDragOver?.(event)
        if (disabled) return
        event.preventDefault()
        event.stopPropagation()
        event.dataTransfer.dropEffect = "copy"
        if (!isDragging) {
            setIsDragging(true)
        }
    }

    const handleDragLeave = (event: React.DragEvent<HTMLDivElement>) => {
        onDragLeave?.(event)
        if (disabled) return
        event.preventDefault()
        event.stopPropagation()
        dragDepthRef.current = Math.max(0, dragDepthRef.current - 1)
        if (dragDepthRef.current === 0) {
            setIsDragging(false)
        }
    }

    const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
        onDrop?.(event)
        if (disabled) return
        event.preventDefault()
        event.stopPropagation()
        dragDepthRef.current = 0
        setIsDragging(false)
        if (event.dataTransfer.files && event.dataTransfer.files.length > 0) {
            addFiles(event.dataTransfer.files)
        }
    }

    return (
        <div
            role="button"
            tabIndex={disabled ? -1 : 0}
            aria-disabled={disabled || undefined}
            data-slot="file-upload-dropzone"
            data-dragging={isDragging ? "" : undefined}
            data-disabled={disabled ? "" : undefined}
            data-invalid={invalid ? "" : undefined}
            onClick={handleClick}
            onKeyDown={handleKeyDown}
            onDragEnter={handleDragEnter}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={cn(
                "group/dropzone relative flex w-full cursor-pointer select-none flex-col items-center justify-center text-center outline-none",
                "rounded-xl border border-dashed border-white/15 bg-white/[0.02] px-6 py-8 transition-colors duration-150",
                "hover:border-white/25 hover:bg-white/[0.04]",
                "data-dragging:border-accent-border data-dragging:bg-card-active",
                "data-invalid:border-destructive/60 data-invalid:bg-destructive/5 group-data-invalid/field:border-destructive/60 group-data-invalid/field:bg-destructive/5",
                "focus-visible:focus-ring",
                "data-disabled:pointer-events-none data-disabled:opacity-50",
                className
            )}
            {...props}
        >
            {children}
        </div>
    )
}

function FileUploadIcon({
    className,
    children,
    ...props
}: React.ComponentProps<"div">) {
    return (
        <div
            data-slot="file-upload-icon"
            aria-hidden="true"
            className={cn(
                "mb-3 flex size-10 items-center justify-center rounded-lg bg-white/[0.05] inset-ring inset-ring-white/10 text-secondary transition-colors",
                "group-hover/dropzone:text-foreground",
                "group-data-dragging/dropzone:bg-accent/15 group-data-dragging/dropzone:inset-ring-accent/40 group-data-dragging/dropzone:text-accent-text",
                "[&_svg]:pointer-events-none [&_svg]:size-5",
                className
            )}
            {...props}
        >
            {children ?? <UploadIcon />}
        </div>
    )
}

function FileUploadTitle({
    className,
    ...props
}: React.ComponentProps<"p">) {
    return (
        <p
            data-slot="file-upload-title"
            className={cn("text-base font-medium leading-snug text-foreground", className)}
            {...props}
        />
    )
}

function FileUploadDescription({
    className,
    ...props
}: React.ComponentProps<"p">) {
    return (
        <p
            data-slot="file-upload-description"
            className={cn("mt-1 text-sm leading-snug text-secondary", className)}
            {...props}
        />
    )
}

function FileUploadMeta({
    className,
    ...props
}: React.ComponentProps<"p">) {
    return (
        <p
            data-slot="file-upload-meta"
            className={cn("mt-1 text-xs leading-snug text-muted", className)}
            {...props}
        />
    )
}

export {
    FileUpload,
    FileUploadDropzone,
    FileUploadIcon,
    FileUploadTitle,
    FileUploadDescription,
    FileUploadMeta,
}
