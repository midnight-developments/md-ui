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
import { Textarea } from "@/components/ui/textarea"
import {
    Field,
    FieldGroup,
    FieldLabel,
    FieldMessage,
} from "@/components/ui/field"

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


                        <Field>
                            <FieldLabel htmlFor="textarea-input">Textarea Input</FieldLabel>
                            <Textarea id="textarea-input" placeholder="Enter message…" />
                        </Field>

                    </FieldGroup>
                </PopupPreview>

                <PopupDetails>
                    <PopupTitle>Input & Textarea</PopupTitle>
                    <PopupDescription>
                        Single-line and multi-line text controls sharing the unified input shell, rim lighting, and focus states.
                    </PopupDescription>

                    <PopupApiReference
                        nodes={[
                            {
                                component: "Input",
                                props: [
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
                                        description: "Marks the field invalid and applies the destructive ring.",
                                    },
                                    {
                                        prop: "className",
                                        type: "string",
                                        description: "Additional CSS classes merged onto the input shell.",
                                    },
                                ],
                            },
                            {
                                component: "InputGroup",
                                children: [
                                    {
                                        component: "InputGroupTextarea",
                                        props: [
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
                                                description: "Prevents editing and dims the textarea.",
                                            },
                                            {
                                                prop: "aria-invalid",
                                                type: "boolean",
                                                values: "true | false",
                                                default: "false",
                                                description: "Marks the textarea invalid inside InputGroup.",
                                            },
                                            {
                                                prop: "className",
                                                type: "string",
                                                description: "Additional CSS classes merged onto the textarea.",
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
