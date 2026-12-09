"use client"

import * as React from "react"
import { toast } from "sonner"
import {
    BellIcon,
    CircleAlertIcon,
    CircleCheckIcon,
    InfoIcon,
    Loader2Icon,
    MousePointerClickIcon,
    OctagonXIcon,
    TriangleAlertIcon,
} from "lucide-react"
import {
    Popup,
    PopupContent,
    PopupPreview,
    PopupDetails,
    PopupTitle,
    PopupDescription,
    PopupApiReference,
    type ApiNode,
    type PopupProps,
} from "@/components/showcase/popup"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldLabel } from "@/components/ui/field"

const positions = [
    { value: "top-left", label: "Top Left", align: "self-start justify-self-start" },
    { value: "top-center", label: "Top Center", align: "self-start justify-self-center" },
    { value: "top-right", label: "Top Right", align: "self-start justify-self-end" },
    { value: "bottom-left", label: "Bottom Left", align: "self-end justify-self-start" },
    { value: "bottom-center", label: "Bottom Center", align: "self-end justify-self-center" },
    { value: "bottom-right", label: "Bottom Right", align: "self-end justify-self-end" },
] as const

const toasterNodes: ApiNode[] = [
    { comment: "Mount once at the root of your app" },
    {
        component: "Toaster",
        props: [
            {
                prop: "position",
                type: '"top-left" | "top-center" | "top-right" | "bottom-left" | "bottom-center" | "bottom-right"',
                default: '"bottom-right"',
                description: "Default viewport corner or edge where toasts appear.",
            },
            {
                prop: "expand",
                type: "boolean",
                default: "false",
                description: "Shows stacked toasts expanded by default instead of collapsed.",
            },
            {
                prop: "richColors",
                type: "boolean",
                default: "false",
                description: "Applies semantic tinted surfaces for success, info, warning, and error toasts.",
            },
            {
                prop: "closeButton",
                type: "boolean",
                default: "false",
                description: "Displays a close button on each toast.",
            },
            {
                prop: "duration",
                type: "number",
                default: "4000",
                description: "Default auto-dismiss duration in milliseconds.",
            },
        ],
    },
    { space: true },
]

export function SonnerPopup({ open, onOpenChange }: PopupProps) {
    const [shouldFail, setShouldFail] = React.useState(false)

    return (
        <Popup open={open} onOpenChange={onOpenChange}>
            <PopupContent>
                <PopupPreview
                    sourcePath="src/components/ui/sonner.tsx"
                    previewPath="src/components/showcase/popups/sonner-popup.tsx"
                >
                    <div className="flex flex-col gap-10 w-full max-w-lg py-2">
                        <div className="flex flex-col gap-3.5">
                            <h3 className="text-lg text-muted leading-none">
                                Standard
                            </h3>
                            <div className="flex flex-wrap items-center gap-3">
                                <Button
                                    variant="secondary"
                                    onClick={() => toast("Event has been created")}
                                >
                                    <BellIcon className="size-4" />
                                    Default
                                </Button>

                                <Button
                                    variant="secondary"
                                    onClick={() =>
                                        toast("Event has been created", {
                                            description: "Monday, December 8th at 6:00 PM",
                                        })
                                    }
                                >
                                    <CircleAlertIcon className="size-4" />
                                    Description
                                </Button>

                                <Button
                                    variant="secondary"
                                    onClick={() =>
                                        toast("Project archived", {
                                            description: "You can restore it anytime from settings.",
                                            action: {
                                                label: "Undo",
                                                onClick: () => toast.info("Archive undone"),
                                            },
                                        })
                                    }
                                >
                                    <MousePointerClickIcon className="size-4" />
                                    With Action
                                </Button>
                            </div>
                        </div>

                        <div className="flex flex-col gap-3.5">
                            <h3 className="text-lg text-muted leading-none">
                                Variants
                            </h3>
                            <div className="flex flex-wrap items-center gap-3">
                                <Button
                                    variant="secondary"
                                    onClick={() =>
                                        toast.success("Changes saved", {
                                            description: "Your workspace settings have been updated.",
                                        })
                                    }
                                >
                                    <CircleCheckIcon className="size-4 text-success" />
                                    Success
                                </Button>

                                <Button
                                    variant="secondary"
                                    onClick={() =>
                                        toast.info("New update available", {
                                            description: "Refresh to apply the latest release.",
                                        })
                                    }
                                >
                                    <InfoIcon className="size-4 text-accent-text" />
                                    Info
                                </Button>

                                <Button
                                    variant="secondary"
                                    onClick={() =>
                                        toast.warning("Storage almost full", {
                                            description: "You have used 90% of your quota.",
                                        })
                                    }
                                >
                                    <TriangleAlertIcon className="size-4 text-warning" />
                                    Warning
                                </Button>

                                <Button
                                    variant="secondary"
                                    onClick={() =>
                                        toast.error("Failed to publish", {
                                            description: "Check your connection and try again.",
                                        })
                                    }
                                >
                                    <OctagonXIcon className="size-4 text-destructive" />
                                    Error
                                </Button>
                            </div>
                        </div>

                        <div className="flex flex-col gap-3.5">
                            <h3 className="text-lg text-muted leading-none">
                                Different Positions
                            </h3>
                            <div className="w-full overflow-hidden rounded-xl border-2 border-border bg-white/2">
                                <div className="flex items-center gap-1.5 border-b border-border bg-white/2 px-3 py-2">
                                    <span className="size-2 rounded-full bg-white/15" />
                                    <span className="size-2 rounded-full bg-white/15" />
                                    <span className="size-2 rounded-full bg-white/15" />
                                </div>
                                <div className="relative grid h-48 grid-cols-3 grid-rows-2 gap-2 p-3">
                                    <div
                                        aria-hidden="true"
                                        className="pointer-events-none select-none absolute inset-0 flex flex-col items-center justify-center gap-2"
                                    >
                                        <div className="h-2 w-24 rounded-full bg-white/5" />
                                        <div className="h-2 w-40 rounded-full bg-white/2.5" />
                                    </div>
                                    {positions.map(({ value, label, align }) => (
                                        <Button
                                            key={value}
                                            variant="secondary"
                                            className={`relative z-1 ${align}`}
                                            onClick={() =>
                                                toast("Positioned notification", {
                                                    description: `Rendered at ${value}`,
                                                    position: value,
                                                })
                                            }
                                        >
                                            {label}
                                        </Button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col gap-3.5">
                            <h3 className="text-lg text-muted leading-none">
                                Promise
                            </h3>
                            <div className="flex flex-col items-start gap-3">
                                <Button
                                    variant="secondary"
                                    onClick={() => {
                                        const fail = shouldFail
                                        toast.promise(
                                            new Promise((resolve, reject) =>
                                                setTimeout(
                                                    () =>
                                                        fail
                                                            ? reject(new Error("Deployment failed"))
                                                            : resolve(undefined),
                                                    1500
                                                )
                                            ),
                                            {
                                                loading: "Deploying build…",
                                                success: "Deployment is live",
                                                error: "Deployment failed",
                                            }
                                        )
                                    }}
                                >
                                    <Loader2Icon className="size-4" />
                                    Promise
                                </Button>

                                <Field orientation="horizontal" className="w-fit">
                                    <Checkbox
                                        id="sonner-promise-fail"
                                        checked={shouldFail}
                                        onCheckedChange={setShouldFail}
                                    />
                                    <FieldLabel htmlFor="sonner-promise-fail" className="cursor-pointer">
                                        Simulate failure
                                    </FieldLabel>
                                </Field>
                            </div>
                        </div>
                    </div>
                </PopupPreview>

                <PopupDetails>
                    <PopupTitle>Sonner</PopupTitle>
                    <PopupDescription>
                        Toast notification system built on Sonner with semantic variants, inline actions, async promise states, and screen positioning.
                    </PopupDescription>

                    <PopupApiReference
                        variants={[
                            {
                                value: "standard",
                                label: "Standard",
                                nodes: [
                                    ...toasterNodes,
                                    { comment: "Standard toast" },
                                    { code: 'toast("Event has been created")' },
                                    { space: true },
                                    { comment: "With description" },
                                    {
                                        code: 'toast("Event has been created", {',
                                        children: [
                                            { code: 'description: "Monday at 6:00 PM",' },
                                        ],
                                        close: "})",
                                    },
                                    { space: true },
                                    { comment: "With action" },
                                    {
                                        code: 'toast("Project archived", {',
                                        children: [
                                            {
                                                code: "action: {",
                                                children: [
                                                    { code: 'label: "Undo",' },
                                                    { code: 'onClick: () => toast.info("Archive undone"),' },
                                                ],
                                                close: "},",
                                            },
                                        ],
                                        close: "})",
                                    },
                                ],
                            },
                            {
                                value: "variants",
                                label: "Variants",
                                nodes: [
                                    ...toasterNodes,
                                    { comment: "Toast variants" },
                                    { code: 'toast.success("Changes saved")' },
                                    { code: 'toast.info("New update available")' },
                                    { code: 'toast.warning("Storage almost full")' },
                                    { code: 'toast.error("Failed to publish")' },
                                ],
                            },
                            {
                                value: "positions",
                                label: "Positions",
                                nodes: [
                                    ...toasterNodes,
                                    { comment: "Position overrides per toast" },
                                    ...positions.flatMap(({ value }, index): ApiNode[] => [
                                        ...(index > 0 ? [{ space: true as const }] : []),
                                        {
                                            code: 'toast("Notification", {',
                                            children: [{ code: `position: "${value}",` }],
                                            close: "})",
                                        },
                                    ]),
                                ],
                            },
                            {
                                value: "promise",
                                label: "Promise",
                                nodes: [
                                    ...toasterNodes,
                                    { comment: "Async promise" },
                                    {
                                        code: "async function fetchProject() {",
                                        children: [
                                            { code: 'const res = await fetch("/api/project")' },
                                            { code: 'if (!res.ok) throw new Error("Failed to load")' },
                                            { code: "return res.json()" },
                                        ],
                                        close: "}",
                                    },
                                    { space: true },
                                    {
                                        code: "toast.promise(fetchProject(), {",
                                        children: [
                                            { code: 'loading: "Loading…",' },
                                            { code: 'success: (data) => `Loaded ${data.name}`,' },
                                            { code: "error: (err) => err.message," },
                                        ],
                                        close: "})",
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
