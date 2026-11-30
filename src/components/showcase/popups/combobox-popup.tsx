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
    ComboboxValue,
    useComboboxAnchor,
} from "@/components/ui/combobox"
import { Field, FieldGroup, FieldLabel, FieldMessage } from "@/components/ui/field"
import { Kbd, KbdArrowDown, KbdArrowLeft, KbdArrowRight, KbdArrowUp, KbdEnter, KbdGroup } from "@/components/ui/kbd"

const options = ["Option 1", "Option 2", "Option 3"]
const groupedOptions = [
    { value: "Group 1", items: ["Option 1", "Option 2"] },
    { value: "Group 2", items: ["Option 3", "Option 4"] },
]

export function ComboboxPopup({ open, onOpenChange }: PopupProps) {
    const chipsAnchor = useComboboxAnchor()
    return (
        <Popup open={open} onOpenChange={onOpenChange}>
            <PopupContent>
                <PopupPreview>
                    <FieldGroup className="max-w-md">
                        <Field>
                            <FieldLabel htmlFor="standard-combobox">Standard Combobox</FieldLabel>
                            <Combobox items={options}>
                                <ComboboxInput id="standard-combobox" placeholder="Search options…" />
                                <ComboboxContent>
                                    <ComboboxList>
                                        {(item) => (
                                            <ComboboxItem key={item} value={item}>
                                                {item}
                                            </ComboboxItem>
                                        )}
                                    </ComboboxList>
                                    <ComboboxEmpty>No options found</ComboboxEmpty>
                                </ComboboxContent>
                            </Combobox>
                        </Field>

                        <Field>
                            <FieldLabel htmlFor="grouped-combobox">Grouped Combobox</FieldLabel>
                            <Combobox items={groupedOptions}>
                                <ComboboxInput id="grouped-combobox" placeholder="Search options…" />
                                <ComboboxContent>
                                    <ComboboxList>
                                        {(group) => (
                                            <ComboboxGroup key={group.value} items={group.items}>
                                                <ComboboxLabel>{group.value}</ComboboxLabel>
                                                <ComboboxCollection>
                                                    {(item: string) => (
                                                        <ComboboxItem key={item} value={item}>
                                                            {item}
                                                        </ComboboxItem>
                                                    )}
                                                </ComboboxCollection>
                                            </ComboboxGroup>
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
                                defaultValue={["Option 1", "Option 2"]}
                            >
                                <ComboboxChips ref={chipsAnchor}>
                                    <ComboboxValue>
                                        {(values: string[]) => (
                                            <>
                                                {values.map((value) => (
                                                    <ComboboxChip key={value}>{value}</ComboboxChip>
                                                ))}
                                                <ComboboxChipsInput
                                                    id="chips-combobox"
                                                    placeholder={values.length === 0 ? "Search options…" : ""}
                                                />
                                            </>
                                        )}
                                    </ComboboxValue>
                                </ComboboxChips>
                                <ComboboxContent anchor={chipsAnchor}>
                                    <ComboboxList>
                                        {(item: string) => (
                                            <ComboboxItem key={item} value={item}>
                                                {item}
                                            </ComboboxItem>
                                        )}
                                    </ComboboxList>
                                    <ComboboxEmpty>No options found</ComboboxEmpty>
                                </ComboboxContent>
                            </Combobox>
                        </Field>

                        <Field data-invalid>
                            <FieldLabel htmlFor="errored-combobox">Errored State</FieldLabel>
                            <Combobox items={options}>
                                <ComboboxInput
                                    id="errored-combobox"
                                    placeholder="Search options…"
                                    aria-invalid
                                />
                                <ComboboxContent>
                                    <ComboboxList>
                                        {(opt: string) => (
                                            <ComboboxItem key={opt} value={opt}>
                                                {opt}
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
                            <Combobox items={options} disabled>
                                <ComboboxInput
                                    id="disabled-combobox"
                                    placeholder="Disabled combobox…"
                                    disabled
                                />
                                <ComboboxContent>
                                    <ComboboxList>
                                        {(opt: string) => (
                                            <ComboboxItem key={opt} value={opt}>
                                                {opt}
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
                                label: "Basic / Grouped",
                                nodes: [
                                    {
                                        component: "Combobox",
                                        props: [
                                            {
                                                prop: "items",
                                                type: "T[]",
                                                description: "Array of options or grouped option objects.",
                                            },
                                            {
                                                prop: "disabled",
                                                type: "boolean",
                                                values: "true | false",
                                                default: "false",
                                                description: "Disables the combobox and its input.",
                                            },
                                        ],
                                        children: [
                                            {
                                                component: "ComboboxInput",
                                                props: [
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
                                                ],
                                            },
                                            {
                                                component: "ComboboxContent",
                                                props: [
                                                    {
                                                        prop: "side",
                                                        type: "string",
                                                        values: "top | bottom | left | right",
                                                        default: "bottom",
                                                        description: "Preferred side to render the popup.",
                                                    },
                                                    {
                                                        prop: "sideOffset",
                                                        type: "number",
                                                        default: "6",
                                                        description: "Distance in pixels between input and popup.",
                                                    },
                                                ],
                                                children: [
                                                    {
                                                        component: "ComboboxList",
                                                        children: [
                                                            {
                                                                component: "ComboboxGroup",
                                                                children: [
                                                                    { component: "ComboboxLabel", text: "Group" },
                                                                    {
                                                                        component: "ComboboxItem",
                                                                        text: "Option",
                                                                        props: [
                                                                            {
                                                                                prop: "variant",
                                                                                type: "string",
                                                                                values: "default | destructive",
                                                                                default: "default",
                                                                                description: "Controls the visual emphasis of the option.",
                                                                            },
                                                                            {
                                                                                prop: "inset",
                                                                                type: "boolean",
                                                                                values: "true | false",
                                                                                default: "false",
                                                                                description: "Adds left padding to align with items that have icons.",
                                                                            },
                                                                        ],
                                                                    },
                                                                ],
                                                            },
                                                        ],
                                                    },
                                                    { component: "ComboboxEmpty", text: "No results" },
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
                                    {
                                        component: "Combobox",
                                        props: [
                                            {
                                                prop: "multiple",
                                                type: "boolean",
                                                values: "true | false",
                                                default: "true",
                                                description: "Enables multi-selection and square checkbox indicators.",
                                            },
                                            {
                                                prop: "items",
                                                type: "T[]",
                                                description: "Array of options.",
                                            },
                                        ],
                                        children: [
                                            {
                                                component: "ComboboxChips",
                                                children: [
                                                    {
                                                        component: "ComboboxChip",
                                                        text: "Option",
                                                        props: [
                                                            {
                                                                prop: "showRemove",
                                                                type: "boolean",
                                                                values: "true | false",
                                                                default: "true",
                                                                description: "Shows the remove button inside the chip.",
                                                            },
                                                        ],
                                                    },
                                                    { component: "ComboboxChipsInput" },
                                                ],
                                            },
                                            {
                                                component: "ComboboxContent",
                                                children: [
                                                    {
                                                        component: "ComboboxList",
                                                        children: [
                                                            { component: "ComboboxItem", text: "Option" },
                                                        ],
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

