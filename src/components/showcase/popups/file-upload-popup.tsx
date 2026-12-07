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
    FileUploadList,
} from "@/components/ui/file-upload"
import {
    Attachment,
    AttachmentAction,
    AttachmentActions,
    AttachmentContent,
    AttachmentDescription,
    AttachmentMedia,
    AttachmentTitle,
} from "@/components/ui/attachment"
import { KbdEnter, KbdGroup, KbdSpace } from "@/components/ui/kbd"

const MAX_FILES = 5
const MAX_SIZE_BYTES = 1 * 1024 * 1024
const ACCEPTED_TYPES = ".png,.jpg,.webp,.pdf,.txt,.md,.ts,.tsx,.json"

function createInitialFiles(): File[] {
    return [
        new File([new Uint8Array(18 * 1024)], "design-tokens.json", {
            type: "application/json",
        }),
        new File([new Uint8Array(420 * 1024)], "component-spec.pdf", {
            type: "application/pdf",
        }),
    ]
}

export function FileUploadPopup({ open, onOpenChange }: PopupProps) {
    const [files, setFiles] = React.useState<File[]>(() => createInitialFiles())

    const handleFilesChange = React.useCallback((nextFiles: File[]) => {
        setFiles(nextFiles)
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
                                onFilesChange={handleFilesChange}
                            >
                                <FileUploadDropzone />

                                <FileUploadList>
                                    {files.map((file, index) => (
                                        <Attachment
                                            key={`${file.name}-${file.size}-${index}`}
                                            orientation="vertical"
                                        >
                                            <AttachmentMedia file={file} />

                                            <AttachmentContent>
                                                <AttachmentTitle file={file} />
                                                <AttachmentDescription file={file} />
                                            </AttachmentContent>

                                            <AttachmentActions>
                                                <AttachmentAction
                                                    aria-label={`Remove ${file.name}`}
                                                    onClick={() =>
                                                        handleFilesChange(
                                                            files.filter((_, i) => i !== index)
                                                        )
                                                    }
                                                >
                                                    <XIcon />
                                                </AttachmentAction>
                                            </AttachmentActions>
                                        </Attachment>
                                    ))}
                                </FileUploadList>
                            </FileUpload>
                        </div>

                        <div className="flex flex-col gap-3">
                            <h3 className="text-lg text-muted leading-none">
                                Disabled
                            </h3>
                            <FileUpload
                                disabled
                                accept=".png,.jpg,.pdf"
                                maxFiles={MAX_FILES}
                                maxSize={MAX_SIZE_BYTES}
                            >
                                <FileUploadDropzone className="py-6" />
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
                                value: "basic",
                                label: "Basic",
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
                                                prop: "defaultFiles",
                                                type: "File[]",
                                                default: "[]",
                                                description: "Initial files when using FileUpload uncontrolled.",
                                            },
                                            {
                                                prop: "files",
                                                type: "File[]",
                                                description: "Controlled list of uploaded files.",
                                            },
                                            {
                                                prop: "onFilesChange",
                                                type: "(files: File[]) => void",
                                                description: "Callback fired whenever files are added, removed, or cleared.",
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
                                                props: [
                                                    {
                                                        prop: "title",
                                                        type: "ReactNode",
                                                        description: "Custom dropzone heading text.",
                                                    },
                                                    {
                                                        prop: "description",
                                                        type: "ReactNode",
                                                        description: "Custom accepted-types copy (falls back to accept).",
                                                    },
                                                    {
                                                        prop: "meta",
                                                        type: "ReactNode",
                                                        description: "Custom limits copy (falls back to maxFiles and maxSize).",
                                                    },
                                                ],
                                            },
                                        ],
                                    },
                                ],
                            },
                            {
                                value: "with-attachments",
                                label: "With Attachments",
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
                                                prop: "invalid",
                                                type: "boolean",
                                                default: "false",
                                                description: "Applies invalid styling to the dropzone.",
                                            },
                                            {
                                                prop: "onFilesChange",
                                                type: "(files: File[]) => void",
                                                description: "Callback fired whenever files are added, removed, or cleared.",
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
                                        ],
                                        children: [
                                            { component: "FileUploadDropzone" },
                                            {
                                                component: "FileUploadList",
                                                children: [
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
                                                                        prop: "file",
                                                                        type: "File",
                                                                        description: "Renders an image thumbnail for image files, or a matching FileIcon.",
                                                                    },
                                                                    {
                                                                        prop: "extension",
                                                                        type: "string",
                                                                        description: "Explicit file extension label when no File object is provided.",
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
