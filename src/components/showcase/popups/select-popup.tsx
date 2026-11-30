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
import {
    Select,
    SelectTrigger,
    SelectValue,
    SelectContent,
    SelectGroup,
    SelectLabel,
    SelectItem,
} from "@/components/ui/select"
import { Field, FieldGroup, FieldLabel, FieldMessage } from "@/components/ui/field"
import { Kbd, KbdArrowDown, KbdArrowUp, KbdEnter, KbdGroup, KbdSpace } from "@/components/ui/kbd"

export function SelectPopup({ open, onOpenChange }: PopupProps) {
    return (
        <Popup open={open} onOpenChange={onOpenChange}>
            <PopupContent>
                <PopupPreview>
                    <FieldGroup className="max-w-md">
                        <Field>
                            <FieldLabel htmlFor="standard-select">Standard Select</FieldLabel>
                            <Select
                                defaultValue="option-1"
                                items={{
                                    "option-1": "Option 1",
                                    "option-2": "Option 2",
                                    "option-3": "Option 3",
                                }}
                            >
                                <SelectTrigger id="standard-select">
                                    <SelectValue placeholder="Select an option…" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="option-1">Option 1</SelectItem>
                                    <SelectItem value="option-2">Option 2</SelectItem>
                                    <SelectItem value="option-3">Option 3</SelectItem>
                                </SelectContent>
                            </Select>
                        </Field>


                        <Field>
                            <FieldLabel htmlFor="grouped-select">Grouped Select</FieldLabel>
                            <Select
                                defaultValue="option-1"
                                items={{
                                    "option-1": "Option 1",
                                    "option-2": "Option 2",
                                    "option-3": "Option 3",
                                    "option-4": "Option 4",
                                }}
                            >
                                <SelectTrigger id="grouped-select">
                                    <SelectValue placeholder="Select an option…" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectGroup>
                                        <SelectLabel>Group 1</SelectLabel>
                                        <SelectItem value="option-1">Option 1</SelectItem>
                                        <SelectItem value="option-2">Option 2</SelectItem>
                                    </SelectGroup>
                                    <SelectGroup>
                                        <SelectLabel>Group 2</SelectLabel>
                                        <SelectItem value="option-3">Option 3</SelectItem>
                                        <SelectItem value="option-4">Option 4</SelectItem>
                                    </SelectGroup>
                                </SelectContent>
                            </Select>
                        </Field>

                        <Field data-invalid>
                            <FieldLabel htmlFor="errored-select">Errored State</FieldLabel>
                            <Select>
                                <SelectTrigger id="errored-select" aria-invalid>
                                    <SelectValue placeholder="Select an option…" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="option-1">Option 1</SelectItem>
                                    <SelectItem value="option-2">Option 2</SelectItem>
                                    <SelectItem value="option-3">Option 3</SelectItem>
                                </SelectContent>
                            </Select>
                            <FieldMessage
                                invalid
                                description="Random Description"
                                error="Please select an option."
                            />
                        </Field>

                        <Field>
                            <FieldLabel htmlFor="disabled-select">Disabled State</FieldLabel>
                            <Select disabled>
                                <SelectTrigger id="disabled-select">
                                    <SelectValue placeholder="Disabled select…" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="option-1">Option 1</SelectItem>
                                    <SelectItem value="option-2">Option 2</SelectItem>
                                </SelectContent>
                            </Select>
                        </Field>
                    </FieldGroup>
                </PopupPreview>

                <PopupDetails>
                    <PopupTitle>Select</PopupTitle>
                    <PopupDescription>
                        Accessible option picker built on Base UI Select primitives with the unified input shell trigger and floating popup shell.
                    </PopupDescription>

                    <PopupApiReference
                        nodes={[
                            {
                                component: "Select",
                                props: [
                                    {
                                        prop: "value",
                                        type: "string",
                                        description: "Controlled selected value.",
                                    },
                                    {
                                        prop: "defaultValue",
                                        type: "string",
                                        description: "Initial selected value when uncontrolled.",
                                    },
                                    {
                                        prop: "disabled",
                                        type: "boolean",
                                        values: "true | false",
                                        default: "false",
                                        description: "Disables the select trigger and menu.",
                                    },
                                ],
                                children: [
                                    {
                                        component: "SelectTrigger",
                                        children: [{ component: "SelectValue" }],
                                    },
                                    {
                                        component: "SelectContent",
                                        props: [
                                            {
                                                prop: "side",
                                                type: "string",
                                                values: "top | bottom | left | right",
                                                default: "bottom",
                                                description: "Preferred side of the trigger to open the menu.",
                                            },
                                            {
                                                prop: "align",
                                                type: "string",
                                                values: "start | center | end",
                                                default: "start",
                                                description: "Alignment along the trigger edge.",
                                            },
                                            {
                                                prop: "sideOffset",
                                                type: "number",
                                                default: "6",
                                                description: "Distance in pixels between trigger and menu.",
                                            },
                                        ],
                                        children: [
                                            {
                                                component: "SelectItem",
                                                text: "Option 1",
                                                props: [
                                                    {
                                                        prop: "variant",
                                                        type: "string",
                                                        values: "default | destructive",
                                                        default: "default",
                                                        description: "Controls the visual emphasis of the item.",
                                                    },
                                                    {
                                                        prop: "inset",
                                                        type: "boolean",
                                                        values: "true | false",
                                                        default: "false",
                                                        description: "Adds left padding to align with items that have icons.",
                                                    },
                                                    {
                                                        prop: "disabled",
                                                        type: "boolean",
                                                        values: "true | false",
                                                        default: "false",
                                                        description: "Prevents selecting this option.",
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
                                keys: <KbdGroup separator="or"><KbdEnter /><KbdSpace /><KbdArrowDown /></KbdGroup>,
                                description: "Opens the menu from the trigger.",
                            },
                            {
                                keys: <KbdGroup separator="or"><KbdArrowDown /><KbdArrowUp /></KbdGroup>,
                                description: "Moves focus between options.",
                            },
                            {
                                keys: <KbdGroup separator="or"><Kbd>Home</Kbd><Kbd>End</Kbd></KbdGroup>,
                                description: "Jumps to the first or last option.",
                            },
                            {
                                keys: <KbdGroup separator="or"><KbdEnter /><KbdSpace /></KbdGroup>,
                                description: "Selects the highlighted option and closes the menu.",
                            },
                            {
                                keys: <Kbd>Escape</Kbd>,
                                description: "Closes the menu and returns focus to the trigger.",
                            },
                        ]}
                    />
                </PopupDetails>
            </PopupContent>
        </Popup>
    )
}
