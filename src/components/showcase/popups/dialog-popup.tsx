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
    Dialog,
    DialogTrigger,
    DialogContent,
    DialogTitle,
    DialogHeader,
    DialogDescription,
    DialogBody,
    DialogFooter,
    DialogClose,
    DialogShell,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Kbd, KbdEnter, KbdGroup, KbdSpace } from "@/components/ui/kbd"

function ExampleDialogBody() {
    return (
        <>
            <DialogHeader>
                <DialogTitle>Dialog Title</DialogTitle>
                <DialogDescription>Dialog Description</DialogDescription>
            </DialogHeader>
            <DialogBody className="flex flex-col gap-2">
                <span className="bg-white/7 p-1.5 rounded-sm w-1/2"></span>
                <span className="bg-white/5 p-4 rounded-sm w-full"></span>
                <span className="bg-white/3 p-1 rounded-sm w-2/3"></span>

                <span className="bg-white/7 p-1.5 rounded-sm w-1/3 mt-6"></span>
                <span className="bg-white/5 p-4 rounded-sm w-full"></span>
                <span className="bg-white/3 p-1 rounded-sm w-2/5"></span>
            </DialogBody>
        </>
    )
}

export function DialogPopup({ open, onOpenChange }: PopupProps) {
    return (
        <Popup open={open} onOpenChange={onOpenChange}>
            <PopupContent>
                <PopupPreview>
                    <div className="flex flex-col gap-20 w-full max-w-md">
                        <div className="flex flex-col gap-5">
                            <h3 className="text-lg text-muted leading-none">
                                Preview
                            </h3>
                            <DialogShell>
                                <ExampleDialogBody />
                                <DialogFooter className="grid grid-cols-2">
                                    <Button variant="secondary">Secondary</Button>
                                    <Button>Primary</Button>
                                </DialogFooter>
                            </DialogShell>
                        </div>

                        <div className="flex flex-col gap-5">
                            <h3 className="text-lg text-muted leading-none">
                                Actual Dialog
                            </h3>
                            <Dialog>
                                <DialogTrigger
                                    render={
                                        <Button variant="secondary">Open Dialog</Button>
                                    }
                                />
                                <DialogContent className="max-w-md">
                                    <ExampleDialogBody />
                                    <DialogFooter className="grid grid-cols-2">
                                        <DialogClose
                                            render={
                                                <Button variant="secondary">Secondary</Button>
                                            }
                                        />
                                        <DialogClose
                                            render={
                                                <Button>Primary</Button>
                                            }
                                        />
                                    </DialogFooter>
                                </DialogContent>
                            </Dialog>
                        </div>
                    </div>
                </PopupPreview>
                <PopupDetails>
                    <PopupTitle>Dialog</PopupTitle>
                    <PopupDescription>
                        A physics-tuned modal dialog featuring custom rim lighting, backdrop blur, and zero DOM layout shifting.
                    </PopupDescription>

                    <PopupApiReference
                        nodes={[
                            {
                                component: "Dialog",
                                props: [
                                    {
                                        prop: "open",
                                        type: "boolean",
                                        values: "true | false",
                                        description: "Controlled open state of the dialog.",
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
                                ],
                                children: [
                                    { component: "DialogTrigger", text: "Open" },
                                    {
                                        component: "DialogContent",
                                        props: [
                                            {
                                                prop: "className",
                                                type: "string",
                                                description: "Additional CSS classes merged onto the dialog content container.",
                                            },
                                        ],
                                        children: [
                                            {
                                                component: "DialogHeader",
                                                children: [
                                                    { component: "DialogTitle", text: "Title" },
                                                    { component: "DialogDescription", text: "…" },
                                                ],
                                            },
                                            { component: "DialogBody", text: "…" },
                                            { component: "DialogFooter", text: "…" },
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
                                description: "Opens the dialog from the trigger.",
                            },
                            {
                                keys: <Kbd>Escape</Kbd>,
                                description: "Closes the dialog and returns focus to the trigger.",
                            },
                        ]}
                    />
                </PopupDetails>
            </PopupContent >
        </Popup >
    )
}
