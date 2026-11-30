"use client"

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
import { Kbd, KbdEnter, KbdGroup, KbdSpace } from "@/components/ui/kbd"
import {
    Popover,
    PopoverTrigger,
    PopoverContent,
    PopoverHeader,
    PopoverTitle,
    PopoverDescription,
} from "@/components/ui/popover"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Info, MessageSquare, MousePointerClick, SlidersHorizontal } from "lucide-react"

const sides = ["top", "bottom", "left", "right"] as const
const alignments = ["start", "center", "end"] as const

export function PopoverPopup({ open, onOpenChange }: PopupProps) {
    return (
        <Popup open={open} onOpenChange={onOpenChange}>
            <PopupContent>
                <PopupPreview>
                    <div className="flex flex-col gap-8 w-full max-w-lg py-2">
                        <div className="flex flex-col gap-3.5">
                            <h3 className="text-lg text-muted leading-none">
                                Variants
                            </h3>
                            <div className="flex flex-wrap items-center gap-3">
                                <Popover>
                                    <PopoverTrigger
                                        render={
                                            <Button variant="secondary">
                                                <Info className="size-4" />
                                                Basic
                                            </Button>
                                        }
                                    />
                                    <PopoverContent className="w-72">
                                        <PopoverHeader>
                                            <PopoverTitle>Popover Title</PopoverTitle>
                                            <PopoverDescription>
                                                A lightweight floating container for contextual details.
                                            </PopoverDescription>
                                        </PopoverHeader>
                                    </PopoverContent>
                                </Popover>

                                <Popover>
                                    <PopoverTrigger
                                        render={
                                            <Button variant="secondary">
                                                <MessageSquare className="size-4" />
                                                With Carat
                                            </Button>
                                        }
                                    />
                                    <PopoverContent showCarat className="w-72">
                                        <PopoverHeader>
                                            <PopoverTitle>Popover With Carat</PopoverTitle>
                                            <PopoverDescription>
                                                Includes a carat pointing directly at the trigger.
                                            </PopoverDescription>
                                        </PopoverHeader>
                                    </PopoverContent>
                                </Popover>

                                <Popover>
                                    <PopoverTrigger
                                        openOnHover
                                        delay={0}
                                        closeDelay={100}
                                        render={
                                            <Button variant="secondary">
                                                <MousePointerClick className="size-4" />
                                                Open on Hover
                                            </Button>
                                        }
                                    />
                                    <PopoverContent showCarat className="w-72">
                                        <PopoverHeader>
                                            <PopoverTitle>Hover Popover</PopoverTitle>
                                            <PopoverDescription>
                                                Opens on hover with openOnHover, delay, and closeDelay.
                                            </PopoverDescription>
                                        </PopoverHeader>
                                    </PopoverContent>
                                </Popover>

                                <Popover>
                                    <PopoverTrigger
                                        render={
                                            <Button variant="secondary">
                                                <SlidersHorizontal className="size-4" />
                                                With Form
                                            </Button>
                                        }
                                    />
                                    <PopoverContent showCarat className="w-72 gap-3">
                                        <PopoverHeader>
                                            <PopoverTitle>Dimensions</PopoverTitle>
                                            <PopoverDescription>
                                                Set the dimensions for the layer.
                                            </PopoverDescription>
                                        </PopoverHeader>
                                        <FieldGroup className="gap-3">
                                            <Field orientation="horizontal">
                                                <FieldLabel htmlFor="popover-width" className="w-16">
                                                    Width
                                                </FieldLabel>
                                                <Input id="popover-width" defaultValue="100%" />
                                            </Field>
                                            <Field orientation="horizontal">
                                                <FieldLabel htmlFor="popover-height" className="w-16">
                                                    Height
                                                </FieldLabel>
                                                <Input id="popover-height" defaultValue="25px" />
                                            </Field>
                                        </FieldGroup>
                                    </PopoverContent>
                                </Popover>
                            </div>
                        </div>

                        <div className="flex flex-col gap-3.5">
                            <h3 className="text-lg text-muted leading-none">
                                Sides (with Carat)
                            </h3>
                            <div className="flex flex-wrap items-center gap-3">
                                {sides.map((side) => (
                                    <Popover key={side}>
                                        <PopoverTrigger
                                            render={
                                                <Button variant="secondary" className="capitalize">
                                                    {side}
                                                </Button>
                                            }
                                        />
                                        <PopoverContent showCarat side={side} align="center" className="w-72">
                                            <PopoverHeader>
                                                <PopoverTitle className="capitalize">
                                                    {side}
                                                </PopoverTitle>
                                                <PopoverDescription>
                                                    Positioned on the {side} edge with center alignment.
                                                </PopoverDescription>
                                            </PopoverHeader>
                                        </PopoverContent>
                                    </Popover>
                                ))}
                            </div>
                        </div>

                        <div className="flex flex-col gap-3.5">
                            <h3 className="text-lg text-muted leading-none">
                                Alignments
                            </h3>
                            <div className="flex flex-wrap items-center gap-3">
                                {alignments.map((align) => (
                                    <Popover key={align}>
                                        <PopoverTrigger
                                            render={
                                                <Button variant="secondary" className="capitalize">
                                                    {align}
                                                </Button>
                                            }
                                        />
                                        <PopoverContent side="bottom" align={align} className="w-72">
                                            <PopoverHeader>
                                                <PopoverTitle className="capitalize">
                                                    Bottom — {align}
                                                </PopoverTitle>
                                                <PopoverDescription>
                                                    Aligned to {align} along the trigger edge.
                                                </PopoverDescription>
                                            </PopoverHeader>
                                        </PopoverContent>
                                    </Popover>
                                ))}
                            </div>
                        </div>
                    </div>
                </PopupPreview>

                <PopupDetails>
                    <PopupTitle>Popover</PopupTitle>
                    <PopupDescription>
                        Non-modal floating overlay built on Base UI Popover primitives for contextual content and forms.
                    </PopupDescription>


                    <PopupApiReference
                        nodes={[
                            {
                                component: "Popover",
                                props: [
                                    {
                                        prop: "open",
                                        type: "boolean",
                                        values: "true | false",
                                        description: "Controlled open state of the popover.",
                                    },
                                    {
                                        prop: "defaultOpen",
                                        type: "boolean",
                                        values: "true | false",
                                        default: "false",
                                        description: "Initial open state when uncontrolled.",
                                    },
                                    {
                                        prop: "onOpenChange",
                                        type: "(open: boolean) => void",
                                        description: "Callback fired when the open state changes.",
                                    },
                                    {
                                        prop: "modal",
                                        type: "boolean",
                                        values: "true | false",
                                        default: "false",
                                        description: "Locks background interaction while the popover is open.",
                                    },
                                ],
                                children: [
                                    {
                                        component: "PopoverTrigger",
                                        props: [
                                            {
                                                prop: "render",
                                                type: "React.ReactElement",
                                                description: "Replaces the default trigger element (e.g. Button).",
                                            },
                                            {
                                                prop: "openOnHover",
                                                type: "boolean",
                                                values: "true | false",
                                                default: "false",
                                                description: "Opens the popover on hover in addition to click.",
                                            },
                                            {
                                                prop: "delay",
                                                type: "number",
                                                default: "300",
                                                description: "Delay in ms before opening on hover.",
                                            },
                                            {
                                                prop: "closeDelay",
                                                type: "number",
                                                default: "0",
                                                description: "Delay in ms before closing after hover leaves.",
                                            },
                                            {
                                                prop: "disabled",
                                                type: "boolean",
                                                values: "true | false",
                                                default: "false",
                                                description: "Disables opening the popover.",
                                            },
                                        ],
                                    },
                                    {
                                        component: "PopoverContent",
                                        props: [
                                            {
                                                prop: "side",
                                                type: "string",
                                                values: "top | bottom | left | right",
                                                default: "bottom",
                                                description: "Preferred side of the trigger to render the popover.",
                                            },
                                            {
                                                prop: "align",
                                                type: "string",
                                                values: "start | center | end",
                                                default: "center",
                                                description: "Alignment of the popover along the trigger edge.",
                                            },
                                            {
                                                prop: "sideOffset",
                                                type: "number",
                                                default: "6 (14 w/ carat)",
                                                description: "Distance in pixels between the trigger and popover.",
                                            },
                                            {
                                                prop: "alignOffset",
                                                type: "number",
                                                default: "0",
                                                description: "Offset in pixels along the alignment axis.",
                                            },
                                            {
                                                prop: "anchor",
                                                type: "Element | RefObject<Element>",
                                                description: "Custom element to position the popover against instead of the trigger.",
                                            },
                                            {
                                                prop: "showCarat",
                                                type: "boolean",
                                                values: "true | false",
                                                default: "false",
                                                description: "Renders an arrow carat pointing at the trigger.",
                                            },
                                            {
                                                prop: "finalFocus",
                                                type: "boolean",
                                                values: "true | false",
                                                default: "true",
                                                description: "Returns focus to the trigger when the popover closes.",
                                            },
                                        ],
                                        children: [
                                            {
                                                component: "PopoverHeader",
                                                children: [
                                                    { component: "PopoverTitle", text: "..." },
                                                    { component: "PopoverDescription", text: "..." },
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
                                description: "Opens or closes the popover from the trigger.",
                            },
                            {
                                keys: <Kbd>Escape</Kbd>,
                                description: "Closes the popover and returns focus to the trigger.",
                            },
                        ]}
                    />
                </PopupDetails>
            </PopupContent>
        </Popup>
    )
}
