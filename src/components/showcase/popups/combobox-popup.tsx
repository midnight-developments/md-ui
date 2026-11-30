"use client"

import * as React from "react"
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
    Combobox,
    ComboboxChip,
    ComboboxChips,
    ComboboxChipsInput,
    ComboboxCollection,
    ComboboxInput,
    ComboboxContent,
    ComboboxList,
    ComboboxGroup,
    ComboboxLabel,
    ComboboxItem,
    ComboboxEmpty,
    ComboboxSeparator,
    ComboboxValue,
} from "@/components/ui/combobox"
import { Field, FieldGroup, FieldLabel, FieldMessage } from "@/components/ui/field"
import { Kbd, KbdArrowDown, KbdArrowLeft, KbdArrowRight, KbdArrowUp, KbdEnter, KbdGroup } from "@/components/ui/kbd"

const options = [
    { label: "Option 1", value: "option-1" },
    { label: "Option 2", value: "option-2" },
    { label: "Option 3", value: "option-3" },
]
const groupedOptions = [
    {
        value: "Group 1",
        items: [
            { label: "Option 1", value: "option-1" },
            { label: "Option 2", value: "option-2" },
        ],
    },
    {
        value: "Group 2",
        items: [
            { label: "Option 3", value: "option-3" },
            { label: "Option 4", value: "option-4" },
        ],
    },
]

const comboboxProps = [
    {
        prop: "items",
        value: "{items}",
        type: "T[]",
        description: "Array of options or grouped option objects.",
    },
    {
        prop: "itemToStringValue",
        value: "{(item) => item.value}",
        type: "(item: T) => string",
        description: "Converts an object item to its string value for form submission and comparison.",
    },
    {
        prop: "value",
        type: "T | T[]",
        description: "Controlled selected value or array of values when multiple.",
    },
    {
        prop: "defaultValue",
        type: "T | T[]",
        description: "Initial selected value when uncontrolled.",
    },
    {
        prop: "onValueChange",
        type: "(value: T | T[]) => void",
        description: "Callback fired when the selected value changes.",
    },
    {
        prop: "open",
        type: "boolean",
        values: "true | false",
        description: "Controlled open state of the combobox popup.",
    },
    {
        prop: "onOpenChange",
        type: "(open: boolean) => void",
        description: "Callback fired when the open state changes.",
    },
    {
        prop: "multiple",
        type: "boolean",
        values: "true | false",
        default: "false",
        description: "Enables multi-selection and checkbox indicators.",
    },
    {
        prop: "disabled",
        type: "boolean",
        values: "true | false",
        default: "false",
        description: "Disables the combobox, trigger, and input.",
    },
]

const comboboxInputProps = [
    {
        prop: "id",
        type: "string",
        description: "Associates the input with a FieldLabel htmlFor.",
    },
    {
        prop: "placeholder",
        type: "string",
        description: "Placeholder text shown when the input is empty.",
    },
    {
        prop: "showTrigger",
        type: "boolean",
        values: "true | false",
        default: "true",
        description: "Shows the chevron trigger inside the input.",
    },
    {
        prop: "disabled",
        type: "boolean",
        values: "true | false",
        default: "false",
        description: "Disables typing in the input.",
    },
    {
        prop: "aria-invalid",
        type: "boolean",
        values: "true | false",
        default: "false",
        description: "Announces the invalid state to assistive technologies.",
    },
]

const comboboxContentProps = [
    {
        prop: "side",
        type: "string",
        values: "top | bottom | left | right",
        default: "bottom",
        description: "Preferred side to render the popup.",
    },
    {
        prop: "align",
        type: "string",
        values: "start | center | end",
        default: "start",
        description: "Alignment along the anchor edge.",
    },
    {
        prop: "sideOffset",
        type: "number",
        default: "6",
        description: "Distance in pixels between input and popup.",
    },
    {
        prop: "alignOffset",
        type: "number",
        default: "0",
        description: "Offset in pixels along the alignment axis.",
    },
    {
        prop: "finalFocus",
        type: "boolean",
        values: "true | false",
        default: "false",
        description: "Returns focus to the trigger when the popup closes.",
    },
]

const comboboxLabelProps = [
    {
        prop: "inset",
        type: "boolean",
        values: "true | false",
        default: "false",
        description: "Adds left padding to align with inset items.",
    },
]

const comboboxItemProps = [
    {
        prop: "key",
        value: "{item.value}",
        type: "string",
        required: true,
        description: "Unique React key for each filtered option.",
    },
    {
        prop: "value",
        value: "{item}",
        type: "T",
        required: true,
        description: "Option object matched against Combobox's value.",
    },
    {
        prop: "disabled",
        type: "boolean",
        values: "true | false",
        default: "false",
        description: "Prevents selecting this option.",
    },
    {
        prop: "inset",
        type: "boolean",
        values: "true | false",
        default: "false",
        description: "Adds left padding to align with items that have icons.",
    },
]

const basicItemsNodes = [
    {
        code: "const items = [",
        children: [
            { code: '{ label: "...", value: "..." },' },
            { code: '{ label: "...", value: "..." },' },
            { code: '{ label: "...", value: "..." },' },
        ],
        close: "]",
    },
    { space: true as const },
]

const basicComboboxNode = {
    component: "Combobox",
    props: comboboxProps,
    children: [
        {
            component: "ComboboxInput",
            props: comboboxInputProps,
        },
        {
            component: "ComboboxContent",
            props: comboboxContentProps,
            children: [
                {
                    component: "ComboboxList",
                    children: [
                        {
                            code: "{(item) => (",
                            children: [
                                {
                                    component: "ComboboxItem",
                                    children: [{ code: "{item.label}" }],
                                    props: comboboxItemProps,
                                },
                            ],
                            close: ")}",
                        },
                    ],
                },
                { component: "ComboboxEmpty", text: "..." },
            ],
        },
    ],
}

export function ComboboxPopup({ open, onOpenChange }: PopupProps) {
    return (
        <Popup open={open} onOpenChange={onOpenChange}>
            <PopupContent>
                <PopupPreview>
                    <FieldGroup className="max-w-md">
                        <Field>
                            <FieldLabel htmlFor="standard-combobox">Standard Combobox</FieldLabel>
                            <Combobox
                                items={options}
                                defaultValue={options[0]}
                                itemToStringValue={(item) => item.value}
                            >
                                <ComboboxInput id="standard-combobox" placeholder="Search options…" />
                                <ComboboxContent>
                                    <ComboboxList>
                                        {(item) => (
                                            <ComboboxItem key={item.value} value={item}>
                                                {item.label}
                                            </ComboboxItem>
                                        )}
                                    </ComboboxList>
                                    <ComboboxEmpty>No options found</ComboboxEmpty>
                                </ComboboxContent>
                            </Combobox>
                        </Field>

                        <Field>
                            <FieldLabel htmlFor="grouped-combobox">Grouped Combobox</FieldLabel>
                            <Combobox
                                items={groupedOptions}
                                defaultValue={groupedOptions[0].items[0]}
                                itemToStringValue={(item) => item.value}
                            >
                                <ComboboxInput id="grouped-combobox" placeholder="Search options…" />
                                <ComboboxContent>
                                    <ComboboxList>
                                        {(group, idx) => (
                                            <React.Fragment key={group.value}>
                                                {idx > 0 && <ComboboxSeparator />}
                                                <ComboboxGroup items={group.items}>
                                                    <ComboboxLabel>{group.value}</ComboboxLabel>
                                                    <ComboboxCollection>
                                                        {(item) => (
                                                            <ComboboxItem key={item.value} value={item}>
                                                                {item.label}
                                                            </ComboboxItem>
                                                        )}
                                                    </ComboboxCollection>
                                                </ComboboxGroup>
                                            </React.Fragment>
                                        )}
                                    </ComboboxList>
                                    <ComboboxEmpty>No options found</ComboboxEmpty>
                                </ComboboxContent>
                            </Combobox>
                        </Field>

                        <Field>
                            <FieldLabel htmlFor="chips-combobox">Multi-select Combobox</FieldLabel>
                            <Combobox
                                multiple
                                items={options}
                                defaultValue={options.slice(0, 2)}
                                itemToStringValue={(item) => item.value}
                            >
                                <ComboboxChips>
                                    <ComboboxValue>
                                        {(values: typeof options) =>
                                            values.map((item) => (
                                                <ComboboxChip key={item.value}>{item.label}</ComboboxChip>
                                            ))
                                        }
                                    </ComboboxValue>
                                    <ComboboxChipsInput
                                        id="chips-combobox"
                                        placeholder="Search options…"
                                    />
                                </ComboboxChips>
                                <ComboboxContent>
                                    <ComboboxList>
                                        {(item) => (
                                            <ComboboxItem key={item.value} value={item}>
                                                {item.label}
                                            </ComboboxItem>
                                        )}
                                    </ComboboxList>
                                    <ComboboxEmpty>No options found</ComboboxEmpty>
                                </ComboboxContent>
                            </Combobox>
                        </Field>

                        <Field data-invalid>
                            <FieldLabel htmlFor="errored-combobox">Errored State</FieldLabel>
                            <Combobox
                                items={options}
                                itemToStringValue={(item: (typeof options)[number]) => item.value}
                            >
                                <ComboboxInput
                                    id="errored-combobox"
                                    placeholder="Search options…"
                                    aria-invalid
                                />
                                <ComboboxContent>
                                    <ComboboxList>
                                        {(item) => (
                                            <ComboboxItem key={item.value} value={item}>
                                                {item.label}
                                            </ComboboxItem>
                                        )}
                                    </ComboboxList>
                                    <ComboboxEmpty>No options found</ComboboxEmpty>
                                </ComboboxContent>
                            </Combobox>
                            <FieldMessage
                                invalid
                                description="Random Description"
                                error="Please select an option."
                            />
                        </Field>

                        <Field>
                            <FieldLabel htmlFor="disabled-combobox">Disabled State</FieldLabel>
                            <Combobox
                                items={options}
                                disabled
                                itemToStringValue={(item: (typeof options)[number]) => item.value}
                            >
                                <ComboboxInput
                                    id="disabled-combobox"
                                    placeholder="Disabled combobox…"
                                    disabled
                                />
                                <ComboboxContent>
                                    <ComboboxList>
                                        {(item) => (
                                            <ComboboxItem key={item.value} value={item}>
                                                {item.label}
                                            </ComboboxItem>
                                        )}
                                    </ComboboxList>
                                    <ComboboxEmpty>No options found</ComboboxEmpty>
                                </ComboboxContent>
                            </Combobox>
                        </Field>
                    </FieldGroup>
                </PopupPreview>

                <PopupDetails>
                    <PopupTitle>Combobox</PopupTitle>
                    <PopupDescription>
                        Searchable option selector built on Base UI Combobox primitives with live filtering and keyboard navigation.
                    </PopupDescription>

                    <PopupApiReference
                        variants={[
                            {
                                value: "basic",
                                label: "Basic",
                                nodes: [
                                    ...basicItemsNodes,
                                    basicComboboxNode,
                                ],
                            },
                            {
                                value: "field",
                                label: "With Field",
                                nodes: [
                                    ...basicItemsNodes,
                                    {
                                        component: "Field",
                                        props: [
                                            {
                                                prop: "data-invalid",
                                                type: "boolean",
                                                values: "true | false",
                                                default: "false",
                                                description: "Applies the destructive ring to the combobox input.",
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
                                                        description: "Associates the label with the ComboboxInput id.",
                                                    },
                                                ],
                                            },
                                            basicComboboxNode,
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
                            {
                                value: "grouped",
                                label: "Grouped",
                                nodes: [
                                    {
                                        code: "const groups = [",
                                        children: [
                                            {
                                                code: "{",
                                                children: [
                                                    { code: 'value: "...",' },
                                                    {
                                                        code: "items: [",
                                                        children: [
                                                            { code: '{ label: "...", value: "..." },' },
                                                        ],
                                                        close: "],",
                                                    },
                                                ],
                                                close: "},",
                                            },
                                        ],
                                        close: "]",
                                    },
                                    { space: true },
                                    {
                                        component: "Combobox",
                                        props: comboboxProps.map((p) =>
                                            p.prop === "items" ? { ...p, value: "{groups}" } : p
                                        ),
                                        children: [
                                            {
                                                component: "ComboboxInput",
                                                props: comboboxInputProps,
                                            },
                                            {
                                                component: "ComboboxContent",
                                                props: comboboxContentProps,
                                                children: [
                                                    {
                                                        component: "ComboboxList",
                                                        children: [
                                                            {
                                                                code: "{(group) => (",
                                                                children: [
                                                                    {
                                                                        component: "ComboboxGroup",
                                                                        props: [
                                                                            {
                                                                                prop: "key",
                                                                                value: "{group.value}",
                                                                                type: "string",
                                                                                required: true,
                                                                                description: "Unique React key for each group.",
                                                                            },
                                                                            {
                                                                                prop: "items",
                                                                                value: "{group.items}",
                                                                                type: "T[]",
                                                                                required: true,
                                                                                description: "Items belonging to this group.",
                                                                            },
                                                                        ],
                                                                        children: [
                                                                            {
                                                                                component: "ComboboxLabel",
                                                                                props: comboboxLabelProps,
                                                                                children: [{ code: "{group.value}" }],
                                                                            },
                                                                            {
                                                                                component: "ComboboxCollection",
                                                                                children: [
                                                                                    {
                                                                                        code: "{(item) => (",
                                                                                        children: [
                                                                                            {
                                                                                                component: "ComboboxItem",
                                                                                                children: [{ code: "{item.label}" }],
                                                                                                props: comboboxItemProps,
                                                                                            },
                                                                                        ],
                                                                                        close: ")}",
                                                                                    },
                                                                                ],
                                                                            },
                                                                        ],
                                                                    },
                                                                    { component: "ComboboxSeparator" },
                                                                ],
                                                                close: ")}",
                                                            },
                                                        ],
                                                    },
                                                    { component: "ComboboxEmpty", text: "..." },
                                                ],
                                            },
                                        ],
                                    },
                                ],
                            },
                            {
                                value: "chips",
                                label: "Chips",
                                nodes: [
                                    ...basicItemsNodes,
                                    {
                                        component: "Combobox",
                                        props: comboboxProps,
                                        children: [
                                            {
                                                component: "ComboboxChips",
                                                children: [
                                                    {
                                                        component: "ComboboxValue",
                                                        children: [
                                                            {
                                                                code: "{(values) =>",
                                                                children: [
                                                                    {
                                                                        code: "values.map((item) => (",
                                                                        children: [
                                                                            {
                                                                                component: "ComboboxChip",
                                                                                children: [{ code: "{item.label}" }],
                                                                                props: [
                                                                                    {
                                                                                        prop: "key",
                                                                                        value: "{item.value}",
                                                                                        type: "string",
                                                                                        required: true,
                                                                                        description: "Unique React key for each selected chip.",
                                                                                    },
                                                                                    {
                                                                                        prop: "showRemove",
                                                                                        type: "boolean",
                                                                                        values: "true | false",
                                                                                        default: "true",
                                                                                        description: "Shows the remove button inside the chip.",
                                                                                    },
                                                                                ],
                                                                            },
                                                                        ],
                                                                        close: "))",
                                                                    },
                                                                ],
                                                                close: "}",
                                                            },
                                                        ],
                                                    },
                                                    {
                                                        component: "ComboboxChipsInput",
                                                        props: [
                                                            {
                                                                prop: "id",
                                                                type: "string",
                                                                description: "Associates the input with a FieldLabel htmlFor.",
                                                            },
                                                            {
                                                                prop: "placeholder",
                                                                type: "string",
                                                                description: "Placeholder text shown inside the chips box.",
                                                            },
                                                            {
                                                                prop: "disabled",
                                                                type: "boolean",
                                                                values: "true | false",
                                                                default: "false",
                                                                description: "Disables typing in the chips input.",
                                                            },
                                                            {
                                                                prop: "aria-invalid",
                                                                type: "boolean",
                                                                values: "true | false",
                                                                default: "false",
                                                                description: "Announces the invalid state to assistive technologies.",
                                                            },
                                                        ],
                                                    },
                                                ],
                                            },
                                            {
                                                component: "ComboboxContent",
                                                props: comboboxContentProps,
                                                children: [
                                                    {
                                                        component: "ComboboxList",
                                                        children: [
                                                            {
                                                                code: "{(item) => (",
                                                                children: [
                                                                    {
                                                                        component: "ComboboxItem",
                                                                        children: [{ code: "{item.label}" }],
                                                                        props: comboboxItemProps,
                                                                    },
                                                                ],
                                                                close: ")}",
                                                            },
                                                        ],
                                                    },
                                                    { component: "ComboboxEmpty", text: "..." },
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
                                keys: <KbdGroup separator="or"><KbdArrowDown /><KbdArrowUp /></KbdGroup>,
                                description: "Opens the list or moves focus between filtered options.",
                            },
                            {
                                keys: <KbdGroup separator="or"><Kbd>Home</Kbd><Kbd>End</Kbd></KbdGroup>,
                                description: "Jumps to the first or last option.",
                            },
                            {
                                keys: <KbdEnter />,
                                description: "Selects the highlighted option.",
                            },
                            {
                                keys: <KbdGroup separator="or"><KbdArrowLeft /><KbdArrowRight /></KbdGroup>,
                                description: "Moves focus between selected chips.",
                            },
                            {
                                keys: <Kbd>Backspace</Kbd>,
                                description: "Removes the focused chip or the last selected chip.",
                            },
                            {
                                keys: <Kbd>Escape</Kbd>,
                                description: "Closes the list or clears the input.",
                            },
                        ]}
                    />
                </PopupDetails>
            </PopupContent>
        </Popup>
    )
}

