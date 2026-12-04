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
} from "@/components/showcase/popup"
import { Spinner } from "@/components/ui/spinner"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export function SpinnerPopup({ open, onOpenChange }: PopupProps) {
    return (
        <Popup open={open} onOpenChange={onOpenChange}>
            <PopupContent>
                <PopupPreview
                    sourcePath="src/components/ui/spinner.tsx"
                    previewPath="src/components/showcase/popups/spinner-popup.tsx"
                >
                    <div className="flex flex-col gap-8 w-full max-w-md py-2">
                        <div className="flex flex-col gap-3">
                            <h3 className="text-lg text-muted leading-none">
                                Sizes
                            </h3>
                            <div className="flex items-center justify-around rounded-xl border border-white/8 bg-white/[0.02] p-5">
                                <Spinner className="size-4" />
                                <Spinner className="size-5" />
                                <Spinner className="size-6" />
                                <Spinner className="size-8" />
                            </div>
                        </div>

                        <div className="flex flex-col gap-3">
                            <h3 className="text-lg text-muted leading-none">
                                Colors
                            </h3>
                            <div className="flex items-center justify-around rounded-xl border border-white/8 bg-white/[0.02] p-5">
                                <Spinner className="size-5 text-foreground" />
                                <Spinner className="size-5 text-muted" />
                                <Spinner className="size-5 text-accent-text" />
                                <Spinner className="size-5 text-success" />
                                <Spinner className="size-5 text-warning" />
                                <Spinner className="size-5 text-destructive" />
                            </div>
                        </div>

                        <div className="flex flex-col gap-3">
                            <h3 className="text-lg text-muted leading-none">
                                With Components
                            </h3>
                            <div className="flex flex-col gap-4 rounded-xl border border-white/8 bg-white/[0.02] p-5">
                                <div className="flex flex-wrap items-center gap-3">
                                    <Button variant="primary" disabled>
                                        <Spinner />
                                        Saving…
                                    </Button>
                                    <Button variant="secondary" disabled>
                                        <Spinner />
                                        Loading
                                    </Button>
                                </div>
                                <div className="flex flex-wrap items-center gap-2.5">
                                    <Badge variant="accent" size="base">
                                        <Spinner className="size-3.5" />
                                        Syncing
                                    </Badge>
                                    <Badge variant="slate" size="base">
                                        <Spinner className="size-3.5" />
                                        Processing
                                    </Badge>
                                </div>
                            </div>
                        </div>
                    </div>
                </PopupPreview>

                <PopupDetails>
                    <PopupTitle>Spinner</PopupTitle>
                    <PopupDescription>
                        Lightweight animated loading indicator built with Lucide icons for buttons, badges, and async states.
                    </PopupDescription>

                    <PopupApiReference
                        variants={[
                            {
                                value: "basic",
                                label: "Basic",
                                nodes: [
                                    {
                                        component: "Spinner",
                                        props: [
                                            {
                                                prop: "className",
                                                type: "string",
                                                description: "Customizes size, color, or animation classes (defaults to size-4 animate-spin).",
                                            },
                                            {
                                                prop: "aria-label",
                                                type: "string",
                                                default: '"Loading"',
                                                description: "Accessible status label announced by screen readers.",
                                            },
                                        ],
                                    },
                                ],
                            },
                            {
                                value: "button",
                                label: "With Button",
                                nodes: [
                                    {
                                        component: "Button",
                                        props: [
                                            {
                                                prop: "disabled",
                                                type: "boolean",
                                                default: "false",
                                                description: "Prevents duplicate submissions while loading.",
                                            },
                                        ],
                                        children: [
                                            { component: "Spinner" },
                                            { code: "Saving…" },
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
