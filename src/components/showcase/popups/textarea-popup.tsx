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
import { Textarea } from "@/components/ui/textarea"
import {
    Field,
    FieldGroup,
    FieldLabel,
    FieldMessage,
} from "@/components/ui/field"

const textareaProps = [
    {
        prop: "placeholder",
        type: "string",
        description: "Placeholder text displayed when the textarea is empty.",
    },
    {
        prop: "disabled",
        type: "boolean",
        values: "true | false",
        default: "false",
        description: "Prevents editing and dims the textarea shell.",
    },
    {
        prop: "aria-invalid",
        type: "boolean",
        values: "true | false",
        default: "false",
        description: "Announces the invalid state to assistive technologies.",
    },
]

export function TextareaPopup({ open, onOpenChange }: PopupProps) {
    return (
        <Popup open={open} onOpenChange={onOpenChange}>
            <PopupContent>
                <PopupPreview>
                    <FieldGroup className="max-w-md">
                        <Field>
                            <FieldLabel htmlFor="standard-textarea">Standard Textarea</FieldLabel>
                            <Textarea id="standard-textarea" placeholder="Enter message…" />
                        </Field>

                        <Field>
                            <FieldLabel htmlFor="description-textarea">Textarea With Description</FieldLabel>
                            <Textarea
                                id="description-textarea"
                                placeholder="Enter message…"
                                aria-describedby="description-textarea-message"
                            />
                            <FieldMessage id="description-textarea-message">
                                Description Goes Here
                            </FieldMessage>
                        </Field>

                        <Field data-invalid>
                            <FieldLabel htmlFor="errored-textarea">Errored State</FieldLabel>
                            <Textarea id="errored-textarea" placeholder="Enter bio…" aria-invalid />
                            <FieldMessage
                                invalid
                                description="Random Description"
                                error="Please enter at least 10 characters."
                            />
                        </Field>

                        <Field>
                            <FieldLabel htmlFor="disabled-textarea">Disabled State</FieldLabel>
                            <Textarea id="disabled-textarea" placeholder="Disabled textarea…" disabled />
                        </Field>
                    </FieldGroup>
                </PopupPreview>

                <PopupDetails>
                    <PopupTitle>Textarea</PopupTitle>
                    <PopupDescription>
                        Multi-line text control sharing the unified input shell, auto-sizing, and focus states.
                    </PopupDescription>

                    <PopupApiReference
                        variants={[
                            {
                                value: "basic",
                                label: "Basic",
                                nodes: [
                                    {
                                        component: "Textarea",
                                        props: textareaProps,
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
                                                        description: "Associates the label with the Textarea id.",
                                                    },
                                                ],
                                            },
                                            {
                                                component: "Textarea",
                                                props: [
                                                    {
                                                        prop: "id",
                                                        type: "string",
                                                        description: "Matches FieldLabel htmlFor for accessibility.",
                                                    },
                                                    ...textareaProps,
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

