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

export function PopoverPopup({ open, onOpenChange }: PopupProps) {
    return (
        <Popup open={open} onOpenChange={onOpenChange}>
            <PopupContent>
                <PopupPreview />

                <PopupDetails>
                    <PopupTitle>Popover</PopupTitle>
                    <PopupDescription>
                        Non-modal floating overlay built on Base UI Popover primitives for contextual content and forms.
                    </PopupDescription>


                    <PopupApiReference
                        nodes={[
                            {
                                component: "Popover",
                                children: [
                                    { component: "PopoverTrigger", text: "Open" },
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
                                                    { component: "PopoverTitle", text: "Title" },
                                                    { component: "PopoverDescription", text: "…" },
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
