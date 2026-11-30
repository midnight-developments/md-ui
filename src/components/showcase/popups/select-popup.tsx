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
    SelectSeparator,
} from "@/components/ui/select"
import { Field, FieldGroup, FieldLabel, FieldMessage } from "@/components/ui/field"
import { Kbd, KbdArrowDown, KbdArrowUp, KbdEnter, KbdGroup, KbdSpace } from "@/components/ui/kbd"
import { GlobeIcon, LayersIcon, ShieldIcon } from "lucide-react"

const selectItems = [
    { label: "Option 1", value: "option-1" },
    { label: "Option 2", value: "option-2" },
    { label: "Option 3", value: "option-3" },
]

const iconSelectItems = [
    { label: "Option 1", value: "option-1", icon: GlobeIcon },
    { label: "Option 2", value: "option-2", icon: LayersIcon },
    { label: "Option 3", value: "option-3", icon: ShieldIcon },
]

const selectProps = [
    {
        prop: "items",
        value: "{items}",
        type: "{ label: string; value: string }[] | Record<string, ReactNode>",
        description: "Maps values to display labels so SelectValue renders before opening.",
    },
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
        prop: "onValueChange",
        type: "(value: string) => void",
        description: "Callback fired when the selected value changes.",
    },
    {
        prop: "open",
        type: "boolean",
        values: "true | false",
        description: "Controlled open state of the select menu.",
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
        description: "Allows selecting multiple options.",
    },
    {
        prop: "required",
        type: "boolean",
        values: "true | false",
        default: "false",
        description: "Marks the select as required for form submission.",
    },
    {
        prop: "disabled",
        type: "boolean",
        values: "true | false",
        default: "false",
        description: "Disables the select trigger and menu.",
    },
]

const selectTriggerProps = [
    {
        prop: "id",
        type: "string",
        description: "Associates the trigger with a FieldLabel htmlFor.",
    },
    {
        prop: "disabled",
        type: "boolean",
        values: "true | false",
        default: "false",
        description: "Disables opening the select menu.",
    },
    {
        prop: "aria-invalid",
        type: "boolean",
        values: "true | false",
        default: "false",
        description: "Announces the invalid state to assistive technologies.",
    },
]

const selectValueProps = [
    {
        prop: "placeholder",
        type: "string",
        description: "Text shown in the trigger before an option is selected.",
    },
]

const selectContentProps = [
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
    {
        prop: "alignOffset",
        type: "number",
        default: "0",
        description: "Offset in pixels along the alignment axis.",
    },
    {
        prop: "alignItemWithTrigger",
        type: "boolean",
        values: "true | false",
        default: "false",
        description: "Aligns the active item directly over the trigger.",
    },
    {
        prop: "finalFocus",
        type: "boolean",
        values: "true | false",
        default: "false",
        description: "Returns focus to the trigger when the menu closes.",
    },
]

const selectLabelProps = [
    {
        prop: "inset",
        type: "boolean",
        values: "true | false",
        default: "false",
        description: "Adds left padding to align with inset items.",
    },
]

const selectItemProps = [
    {
        prop: "key",
        value: "{item.value}",
        type: "string",
        required: true,
        description: "Unique React key for each mapped option.",
    },
    {
        prop: "value",
        value: "{item.value}",
        type: "string",
        required: true,
        description: "Value submitted and matched against Select's value.",
    },
    {
        prop: "disabled",
        value: "{item.disabled}",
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

const basicSelectNode = {
    component: "Select",
    props: selectProps,
    children: [
        {
            component: "SelectTrigger",
            props: selectTriggerProps,
            children: [{ component: "SelectValue", props: selectValueProps }],
        },
        {
            component: "SelectContent",
            props: selectContentProps,
            children: [
                {
                    code: "{items.map((item) => (",
                    children: [
                        {
                            component: "SelectItem",
                            children: [{ code: "{item.label}" }],
                            props: selectItemProps,
                        },
                    ],
                    close: "))}",
                },
            ],
        },
    ],
}

export function SelectPopup({ open, onOpenChange }: PopupProps) {
    return (
        <Popup open={open} onOpenChange={onOpenChange}>
            <PopupContent>
                <PopupPreview>
                    <FieldGroup className="max-w-md">
                        <Field>
                            <FieldLabel htmlFor="standard-select">Standard Select</FieldLabel>
                            <Select defaultValue="option-1" items={selectItems}>
                                <SelectTrigger id="standard-select">
                                    <SelectValue placeholder="Select an option…" />
                                </SelectTrigger>
                                <SelectContent>
                                    {selectItems.map((item) => (
                                        <SelectItem key={item.value} value={item.value}>
                                            {item.label}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </Field>


                        <Field>
                            <FieldLabel htmlFor="icon-select">Select With Icons</FieldLabel>
                            <Select defaultValue="option-1" items={iconSelectItems}>
                                <SelectTrigger id="icon-select">
                                    <SelectValue placeholder="Select an option…" />
                                </SelectTrigger>
                                <SelectContent>
                                    {iconSelectItems.map((item) => (
                                        <SelectItem key={item.value} value={item.value}>
                                            <item.icon />
                                            {item.label}
                                        </SelectItem>
                                    ))}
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
                                    <SelectSeparator />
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
                        variants={[
                            {
                                value: "basic",
                                label: "Basic",
                                nodes: [
                                    ...basicItemsNodes,
                                    basicSelectNode,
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
                                                description: "Applies the destructive ring to the select trigger.",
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
                                                        description: "Associates the label with the SelectTrigger id.",
                                                    },
                                                ],
                                            },
                                            basicSelectNode,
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
                                value: "icons",
                                label: "With Icons",
                                nodes: [
                                    {
                                        code: "const items = [",
                                        children: [
                                            { code: '{ label: "...", value: "...", icon: GlobeIcon },' },
                                            { code: '{ label: "...", value: "..." },' },
                                        ],
                                        close: "]",
                                    },
                                    { space: true },
                                    {
                                        component: "Select",
                                        props: selectProps,
                                        children: [
                                            {
                                                component: "SelectTrigger",
                                                props: selectTriggerProps,
                                                children: [{ component: "SelectValue", props: selectValueProps }],
                                            },
                                            {
                                                component: "SelectContent",
                                                props: selectContentProps,
                                                children: [
                                                    {
                                                        code: "{items.map((item) => (",
                                                        children: [
                                                            {
                                                                component: "SelectItem",
                                                                children: [
                                                                    { code: "{item.icon && <item.icon />}" },
                                                                    { code: "{item.label}" },
                                                                ],
                                                                props: [
                                                                    ...selectItemProps.slice(0, 2),
                                                                    { ...selectItemProps[3], value: "{!item.icon}" },
                                                                    selectItemProps[2],
                                                                ],
                                                            },
                                                        ],
                                                        close: "))}",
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
                                                    { code: 'label: "...",' },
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
                                    { code: "const items = groups.flatMap((g) => g.items)" },
                                    { space: true },
                                    {
                                        component: "Select",
                                        props: selectProps,
                                        children: [
                                            {
                                                component: "SelectTrigger",
                                                props: selectTriggerProps,
                                                children: [{ component: "SelectValue", props: selectValueProps }],
                                            },
                                            {
                                                component: "SelectContent",
                                                props: selectContentProps,
                                                children: [
                                                    {
                                                        code: "{groups.map((group) => (",
                                                        children: [
                                                            {
                                                                component: "SelectGroup",
                                                                props: [
                                                                    {
                                                                        prop: "key",
                                                                        value: "{group.label}",
                                                                        type: "string",
                                                                        required: true,
                                                                        description: "Unique React key for each mapped group.",
                                                                    },
                                                                ],
                                                                children: [
                                                                    {
                                                                        component: "SelectLabel",
                                                                        props: selectLabelProps,
                                                                        children: [{ code: "{group.label}" }],
                                                                    },
                                                                    {
                                                                        code: "{group.items.map((item) => (",
                                                                        children: [
                                                                            {
                                                                                component: "SelectItem",
                                                                                children: [{ code: "{item.label}" }],
                                                                                props: selectItemProps,
                                                                            },
                                                                        ],
                                                                        close: "))}",
                                                                    },
                                                                ],
                                                            },
                                                            { component: "SelectSeparator" },
                                                        ],
                                                        close: "))}",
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
