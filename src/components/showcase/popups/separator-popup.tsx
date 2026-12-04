"use client"

import {
    Popup,
    PopupContent,
    PopupPreview,
    PopupDetails,
    PopupTitle,
    PopupDescription,
    PopupApiReference,
    type PopupProps,
    type PropRow,
} from "@/components/showcase/popup"
import { Separator } from "@/components/ui/seperator"

const orientationProp: PropRow = {
    prop: "orientation",
    type: '"horizontal" | "vertical"',
    default: "horizontal",
    description: "Controls whether the separator renders horizontally or vertically.",
}

const variantProp: PropRow = {
    prop: "variant",
    type: '"default" | "text"',
    default: "default",
    description: "Switches between a solid divider line and a split line with centered text.",
}

export function SeparatorPopup({ open, onOpenChange }: PopupProps) {
    return (
        <Popup open={open} onOpenChange={onOpenChange}>
            <PopupContent>
                <PopupPreview
                    sourcePath="src/components/ui/seperator.tsx"
                    previewPath="src/components/showcase/popups/separator-popup.tsx"
                >
                    <div className="flex flex-col gap-8 w-full max-w-md py-2">
                        <div className="flex flex-col gap-3">
                            <h3 className="text-lg text-muted leading-none">
                                Horizontal
                            </h3>
                            <div className="flex flex-col gap-4 rounded-xl border border-border bg-white/[0.02] p-4">
                                <div className="h-8 w-full rounded-lg bg-white/[0.04]" />
                                <Separator />
                                <div className="h-8 w-full rounded-lg bg-white/[0.04]" />
                            </div>
                        </div>

                        <div className="flex flex-col gap-3">
                            <h3 className="text-lg text-muted leading-none">
                                Text Variant
                            </h3>
                            <div className="flex flex-col gap-4 rounded-xl border border-border bg-white/[0.02] p-4">
                                <div className="h-8 w-full rounded-lg bg-white/[0.04]" />
                                <Separator variant="text">or continue with</Separator>
                                <div className="h-8 w-full rounded-lg bg-white/[0.04]" />
                            </div>
                        </div>

                        <div className="flex flex-col gap-3">
                            <h3 className="text-lg text-muted leading-none">
                                Vertical
                            </h3>
                            <div className="flex flex-col gap-3">
                                <div className="flex h-14 items-center gap-4 rounded-xl border border-border bg-white/[0.02] p-3">
                                    <div className="h-full flex-1 rounded-lg bg-white/[0.04]" />
                                    <Separator orientation="vertical" />
                                    <div className="h-full flex-1 rounded-lg bg-white/[0.04]" />
                                    <Separator orientation="vertical" />
                                    <div className="h-full flex-1 rounded-lg bg-white/[0.04]" />
                                </div>
                                <div className="flex h-24 items-center gap-4 rounded-xl border border-border bg-white/[0.02] p-3">
                                    <div className="h-full flex-1 rounded-lg bg-white/[0.04]" />
                                    <Separator orientation="vertical" variant="text">
                                        or
                                    </Separator>
                                    <div className="h-full flex-1 rounded-lg bg-white/[0.04]" />
                                </div>
                            </div>
                        </div>
                    </div>
                </PopupPreview>

                <PopupDetails>
                    <PopupTitle>Separator</PopupTitle>
                    <PopupDescription>
                        Accessible visual divider built on Base UI Separator primitives with horizontal, vertical, and centered text variants.
                    </PopupDescription>

                    <PopupApiReference
                        variants={[
                            {
                                value: "default",
                                label: "Default",
                                nodes: [
                                    {
                                        component: "Separator",
                                        props: [orientationProp, variantProp],
                                    },
                                ],
                            },
                            {
                                value: "text",
                                label: "Text",
                                nodes: [
                                    {
                                        component: "Separator",
                                        text: "or",
                                        props: [
                                            { ...variantProp, value: '"text"' },
                                            orientationProp,
                                        ],
                                    },
                                ],
                            },
                        ]}
                    />
                </PopupDetails>
            </PopupContent>
        </Popup>
    )
}
