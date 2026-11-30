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
import { Input } from "@/components/ui/input"
import {
    Field,
    FieldGroup,
    FieldLabel,
    FieldMessage,
} from "@/components/ui/field"

const inputProps = [
    {
        prop: "placeholder",
        type: "string",
        description: "Placeholder text displayed when the input is empty.",
    },
    {
        prop: "disabled",
        type: "boolean",
        values: "true | false",
        default: "false",
        description: "Prevents editing and dims the input shell.",
    },
    {
        prop: "aria-invalid",
        type: "boolean",
        values: "true | false",
        default: "false",
        description: "Announces the invalid state to assistive technologies.",
    },
]

export function InputPopup({ open, onOpenChange }: PopupProps) {
    return (
        <Popup open={open} onOpenChange={onOpenChange}>
            <PopupContent>
                <PopupPreview>
                    <FieldGroup className="max-w-md">
                        <Field>
                            <FieldLabel htmlFor="standard-input">Standard Input</FieldLabel>
                            <Input id="standard-input" placeholder="Enter text…" />
                        </Field>

                        <Field>
                            <FieldLabel htmlFor="description-input">Input With Description</FieldLabel>
                            <Input
                                id="description-input"
                                placeholder="Enter text…"
                                aria-describedby="description-input-message"
                            />
                            <FieldMessage id="description-input-message">
                                Description Goes Here
                            </FieldMessage>
                        </Field>

                        <Field data-invalid>
                            <FieldLabel htmlFor="errored-input">Errored State</FieldLabel>
                            <Input id="errored-input" placeholder="Enter email…" aria-invalid />
                            <FieldMessage
                                invalid
                                description="Random Description"
                                error="Please enter a valid email address (e.g. name@domain.com)."
                            />
                        </Field>

                        <Field>
                            <FieldLabel htmlFor="disabled-input">Disabled State</FieldLabel>
                            <Input id="disabled-input" placeholder="Disabled input…" disabled />
                        </Field>
                    </FieldGroup>
                </PopupPreview>

                <PopupDetails>
                    <PopupTitle>Input</PopupTitle>
                    <PopupDescription>
                        Single-line text control sharing the unified input shell, rim lighting, and focus states.
                    </PopupDescription>

                    <PopupApiReference
                        variants={[
                            {
                                value: "basic",
                                label: "Basic",
                                nodes: [
                                    {
                                        component: "Input",
                                        props: inputProps,
                                    },
                                ],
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
                                                values: "true | false",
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
                                                        description: "Associates the label with the Input id.",
                                                    },
                                                ],
                                            },
                                            {
                                                component: "Input",
                                                props: [
                                                    {
                                                        prop: "id",
                                                        type: "string",
                                                        description: "Matches FieldLabel htmlFor for accessibility.",
                                                    },
                                                    ...inputProps,
                                                ],
                                            },
                                            {
                                                component: "FieldMessage",
                                                props: [
                                                    {
                                                        prop: "invalid",
                                                        type: "boolean",
                                                        values: "true | false",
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
                </PopupDetails>
            </PopupContent>
        </Popup>
    )
}
