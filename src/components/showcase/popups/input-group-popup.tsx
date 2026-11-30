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
    InputGroup,
    InputGroupAddon,
    InputGroupButton,
    InputGroupInput,
    InputGroupText,
    InputGroupTextarea,
} from "@/components/ui/input-group"
import { PasswordInput } from "@/components/ui/password-input"
import { Field, FieldGroup, FieldLabel, FieldMessage } from "@/components/ui/field"
import { CopyIcon, FileCode, RotateCw, Search, CreditCardIcon } from "lucide-react"
import { KbdEnter, KbdGroup, KbdSpace } from "@/components/ui/kbd"

const addonProps = [
    {
        prop: "align",
        type: '"inline-start" | "inline-end" | "block-start" | "block-end"',
        default: "inline-start",
        description: "Positions the addon relative to the input or textarea.",
    },
]

const inputGroupNode = {
    component: "InputGroup",
    children: [
        { comment: "Single-line or multi-line control" },
        { component: "InputGroupInput" },
        { component: "InputGroupTextarea" },
        { space: true as const },
        { comment: "Icon addon" },
        {
            component: "InputGroupAddon",
            props: addonProps,
            children: [
                { component: "SearchIcon" },
            ],
        },
        { space: true as const },
        { comment: "Text addon" },
        {
            component: "InputGroupAddon",
            props: addonProps,
            children: [
                {
                    component: "InputGroupText",
                    text: "...",
                },
            ],
        },
        { space: true as const },
        { comment: "Button addon" },
        {
            component: "InputGroupAddon",
            props: addonProps,
            children: [
                {
                    component: "InputGroupButton",
                    text: "...",
                    props: [
                        {
                            prop: "variant",
                            type: '"primary" | "secondary" | "destructive" | "ghost" | "link"',
                            default: "ghost",
                            description: "Controls the visual style of the button.",
                        },
                        {
                            prop: "type",
                            type: '"button" | "submit" | "reset"',
                            default: "button",
                            description: "Native HTML button type.",
                        },
                    ],
                },
            ],
        },
    ],
}

export function InputGroupPopup({ open, onOpenChange }: PopupProps) {
    return (
        <Popup open={open} onOpenChange={onOpenChange}>
            <PopupContent>
                <PopupPreview
                    sourcePath="src/components/ui/input-group.tsx"
                    previewPath="src/components/showcase/popups/input-group-popup.tsx"
                >
                    <FieldGroup className="max-w-md">
                        <Field>
                            <FieldLabel htmlFor="search-input-group">Search Input</FieldLabel>
                            <InputGroup>
                                <InputGroupAddon align="inline-start">
                                    <Search className="size-4 text-muted" />
                                </InputGroupAddon>
                                <InputGroupInput id="search-input-group" placeholder="Searchâ€¦" />
                            </InputGroup>
                        </Field>

                        <Field>
                            <FieldLabel htmlFor="password-input-group">Password Input</FieldLabel>
                            <PasswordInput id="password-input-group" placeholder="Enter passwordâ€¦" />
                        </Field>

                        <Field>
                            <FieldLabel htmlFor="currency-input-group">Currency Input</FieldLabel>
                            <InputGroup>
                                <InputGroupAddon align="inline-start">
                                    <InputGroupText>$</InputGroupText>
                                </InputGroupAddon>
                                <InputGroupInput id="currency-input-group" placeholder="0.00" />
                                <InputGroupAddon align="inline-end">
                                    <InputGroupText>USD</InputGroupText>
                                </InputGroupAddon>
                            </InputGroup>
                        </Field>

                        <Field>
                            <FieldLabel htmlFor="code-input-group">Block Input</FieldLabel>
                            <InputGroup>
                                <InputGroupAddon align="block-start" className="justify-between border-b ">
                                    <InputGroupText className="font-mono">
                                        <FileCode className="size-4" />
                                        script.js
                                    </InputGroupText>
                                    <InputGroupButton className="ml-auto mr-1" aria-label="Reset code">
                                        <RotateCw />
                                    </InputGroupButton>
                                    <InputGroupButton aria-label="Copy code">
                                        <CopyIcon />
                                    </InputGroupButton>
                                </InputGroupAddon>
                                <InputGroupTextarea
                                    id="code-input-group"
                                    placeholder="console.log('Hello, world!');"
                                    className=" min-h-28"
                                />
                                <InputGroupAddon align="block-end" className="border-t">
                                    <InputGroupText className="text-sm">
                                        Line 1, Column 1
                                    </InputGroupText>

                                </InputGroupAddon>
                            </InputGroup>
                        </Field>

                        <Field data-invalid>
                            <FieldLabel htmlFor="errored-input-group">Errored State</FieldLabel>
                            <InputGroup>
                                <InputGroupAddon align="inline-start">
                                    <CreditCardIcon className="size-4 text-muted" />
                                </InputGroupAddon>
                                <InputGroupInput
                                    id="errored-input-group"
                                    placeholder="Searchâ€¦"
                                    aria-invalid
                                />
                            </InputGroup>
                            <FieldMessage
                                invalid
                                description="Random Description"
                                error="Please enter a valid card number."
                            />
                        </Field>

                        <Field>
                            <FieldLabel htmlFor="disabled-input-group">Disabled State</FieldLabel>
                            <InputGroup>
                                <InputGroupAddon align="inline-start">
                                    <Search className="size-4 text-muted" />
                                </InputGroupAddon>
                                <InputGroupInput
                                    id="disabled-input-group"
                                    placeholder="Disabled inputâ€¦"
                                    disabled
                                />
                            </InputGroup>
                        </Field>
                    </FieldGroup>
                </PopupPreview>

                <PopupDetails>
                    <PopupTitle>InputGroup</PopupTitle>
                    <PopupDescription>
                        Composable input container supporting leading and trailing icon or text addons inside the input shell.
                    </PopupDescription>

                    <PopupApiReference
                        variants={[
                            {
                                value: "basic",
                                label: "Basic",
                                nodes: [inputGroupNode],
                            },
                            {
                                value: "field",
                                label: "With Field",
                                nodes: [
                                    {
                                        component: "Field",
                                        props: [
                                            {
                                                prop: "data-invalid",
                                                type: "boolean",
                                                default: "false",
                                                description: "Applies the destructive ring to the input shell.",
                                            },
                                        ],
                                        children: [
                                            {
                                                component: "FieldLabel",
                                                text: "...",
                                                props: [
                                                    {
                                                        prop: "htmlFor",
                                                        type: "string",
                                                        description: "Associates the label with the InputGroupInput id.",
                                                    },
                                                ],
                                            },
                                            inputGroupNode,
                                            {
                                                component: "FieldMessage",
                                                props: [
                                                    {
                                                        prop: "invalid",
                                                        type: "boolean",
                                                        default: "false",
                                                        description: "Renders error when truthy, otherwise renders description.",
                                                    },
                                                    {
                                                        prop: "description",
                                                        type: "React.ReactNode",
                                                        description: "Helper text shown when not invalid.",
                                                    },
                                                    {
                                                        prop: "error",
                                                        type: "React.ReactNode",
                                                        description: "Error message shown when invalid is true.",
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
                                description: "Activates the focused button in the group.",
                            },
                        ]}
                    />
                </PopupDetails>
            </PopupContent>
        </Popup >
    )
}

