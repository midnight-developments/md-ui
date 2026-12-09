import * as React from "react"
import {
    Card,
    CardPreview,
    CardTitle,
    CardContent,
} from '@/components/showcase/card'
import { ShowcaseBackground } from '@/components/showcase/background'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText } from '@/components/ui/input-group'
import { Kbd, KbdGroup } from '@/components/ui/kbd'
import { Select, SelectTrigger, SelectValue } from '@/components/ui/select'
import {
    Combobox,
    ComboboxChip,
    ComboboxChips,
    ComboboxChipsInput,
    ComboboxValue,
} from '@/components/ui/combobox'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Field, FieldLabel, FieldLegend, FieldSet } from '@/components/ui/field'
import { Badge } from '@/components/ui/badge'
import { Ban, CircleCheckIcon, Copy, InfoIcon, Mail, MoreHorizontal, Search, Share2, UploadIcon, User, UserMinus, XIcon } from 'lucide-react'
import JavaIcon from '@/assets/icons/java.svg?react'
import GoIcon from '@/assets/icons/go.svg?react'
import JavaScriptIcon from '@/assets/icons/javascript.svg?react'
import { Dialog, DialogShell } from '@/components/ui/dialog'
import { PopupCheckIcon, PopupItem, PopupItemText, PopupSeparator, PopupShell } from '@/components/ui/popup-shell'
import { Indicator, IndicatorActive } from '@/components/ui/indicator'


import { ButtonPopup } from '@/components/showcase/popups/button-popup'
import { InputPopup } from '@/components/showcase/popups/input-popup'
import { TextareaPopup } from '@/components/showcase/popups/textarea-popup'
import { InputGroupPopup } from '@/components/showcase/popups/input-group-popup'
import { SelectPopup } from '@/components/showcase/popups/select-popup'
import { ComboboxPopup } from '@/components/showcase/popups/combobox-popup'
import { DropdownPopup } from '@/components/showcase/popups/dropdown-popup'
import { PopoverPopup } from '@/components/showcase/popups/popover-popup'
import { RadioPopup } from '@/components/showcase/popups/radio-popup'
import { CheckboxPopup } from '@/components/showcase/popups/checkbox-popup'
import { BadgePopup } from '@/components/showcase/popups/badge-popup'
import { DialogPopup } from '@/components/showcase/popups/dialog-popup'
import { ShareProjectPopup, ShareProjectDialog } from '@/components/showcase/popups/share-project-popup'
import { IntegrationDialogPopup, IntegrationDialog } from '@/components/showcase/popups/integration-dialog-popup'
import { BillingDialogPopup } from '@/components/showcase/popups/billing-dialog-popup'
import { TabsPopup } from '@/components/showcase/popups/tabs-popup'
import { SeparatorPopup } from '@/components/showcase/popups/separator-popup'
// import { SpinnerPopup } from '@/components/showcase/popups/spinner-popup'
import { FileUploadPopup } from '@/components/showcase/popups/file-upload-popup'
import { SonnerPopup } from '@/components/showcase/popups/sonner-popup'
import { CheckboxGroup, Checkbox } from '@/components/ui/checkbox'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Separator } from '@/components/ui/seperator'
// import { Spinner } from '@/components/ui/spinner'
import {
    FileUpload,
    FileUploadDropzone,
} from '@/components/ui/file-upload'
import {
    Attachment,
    AttachmentAction,
    AttachmentActions,
    AttachmentContent,
    AttachmentDescription,
    AttachmentMedia,
    AttachmentTitle,
} from '@/components/ui/attachment'

type PopupId =
    | 'button'
    | 'input'
    | 'textarea'
    | 'input-group'
    | 'select'
    | 'combobox'
    | 'dropdown'
    | 'popover'
    | 'radio'
    | 'checkbox'
    | 'badge'
    | 'dialog'
    | 'tabs'
    | 'separator'
    | 'spinner'
    | 'file-upload'
    | 'sonner'
    | 'database-creation'
    | 'integration-dialog'
    | 'billing-dialog'
    | null

export default function App() {
    const [activePopup, setActivePopup] = React.useState<PopupId>(null)

    return (
        <div className="min-h-screen font-sans selection:text-white py-16 relative z-1">
            <ShowcaseBackground />
            <div className="max-w-screen-2xl mx-auto flex flex-col gap-16">

                {/* Header */}
                <header className="flex flex-col items-center text-center gap-3">
                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-foreground leading-[1.05]">
                        UI/UX Showcase By Danyal Asghar
                    </h1>

                    <p className="text-base sm:text-lg text-muted font-normal max-w-2xl">
                        Click any card to inspect interactive states and architecture :)
                        <br></br>
                        <br></br>
                        A quick demonstration of some of my UI component designs with some mockups. Engineered with Base UI headless primitives and Tailwind CSS.
                    </p>
                </header>

                <div className="flex flex-col gap-20">
                    {/* Mockups */}
                    <section className="flex flex-col gap-5">
                        <h2 className="text-3xl font-medium text-foreground">Mockups Using Components</h2>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                            <Card onClick={() => setActivePopup('database-creation')}>
                                <CardPreview className="items-start">
                                    <div className="scale-75 -mt-14">
                                        <Dialog>
                                            <ShareProjectDialog />
                                        </Dialog>
                                    </div>
                                </CardPreview>
                                <CardContent>
                                    <CardTitle>Share Project</CardTitle>
                                </CardContent>
                            </Card>

                            <Card onClick={() => setActivePopup('integration-dialog')}>
                                <CardPreview className="items-start">
                                    <div className="scale-85 -mt-5">
                                        <Dialog>
                                            <IntegrationDialog />
                                        </Dialog>
                                    </div>
                                </CardPreview>
                                <CardContent>
                                    <CardTitle>Meeting Confirmation Dialog</CardTitle>
                                </CardContent>
                            </Card>

                            <Card onClick={() => setActivePopup('billing-dialog')}>
                                <CardPreview>
                                    <div className="w-full max-w-[220px] pointer-events-none select-none">
                                        <DialogShell className="w-full p-4 gap-3 rounded-xl border border-white/10">
                                            <div className="flex flex-col gap-1">
                                                <span className="text-sm font-medium text-foreground">Form Dialog</span>
                                                <span className="text-xs text-muted">Mockup shell</span>
                                            </div>
                                            <div className="flex flex-col gap-1.5 pt-1">
                                                <div className="h-2 w-full bg-white/10 rounded" />
                                                <div className="h-2 w-2/3 bg-white/5 rounded" />
                                            </div>
                                        </DialogShell>
                                    </div>
                                </CardPreview>
                                <CardContent>
                                    <CardTitle>Form Dialog</CardTitle>
                                </CardContent>
                            </Card>
                        </div>
                    </section>

                    <Separator />

                    {/* Inputs */}
                    <section className="flex flex-col gap-5">
                        <h2 className="text-3xl font-medium text-foreground">Input Components</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                            <Card onClick={() => setActivePopup('input')}>
                                <CardPreview>
                                    <Field className="w-full max-w-[210px] pointer-events-none select-none">
                                        <FieldLabel>Input</FieldLabel>
                                        <Input placeholder="Enter text…" readOnly />
                                    </Field>
                                </CardPreview>
                                <CardContent>
                                    <CardTitle>Input</CardTitle>
                                </CardContent>
                            </Card>

                            <Card onClick={() => setActivePopup('textarea')}>
                                <CardPreview>
                                    <Field className="w-full max-w-[210px] pointer-events-none select-none">
                                        <FieldLabel>Textarea</FieldLabel>
                                        <Textarea placeholder="Enter message…" readOnly />
                                    </Field>
                                </CardPreview>
                                <CardContent>
                                    <CardTitle>Textarea</CardTitle>
                                </CardContent>
                            </Card>

                            <Card onClick={() => setActivePopup('input-group')}>
                                <CardPreview>
                                    <div className="w-full max-w-[265px] pointer-events-none select-none flex flex-col gap-2.5">
                                        <InputGroup>
                                            <InputGroupAddon align="inline-start">
                                                <Search className="size-4 text-muted" />
                                            </InputGroupAddon>
                                            <InputGroupInput placeholder="Search…" readOnly />
                                            <InputGroupAddon align="inline-end">
                                                <KbdGroup className="gap-1">
                                                    <Kbd>⌘</Kbd>
                                                    <Kbd>K</Kbd>
                                                </KbdGroup>
                                            </InputGroupAddon>
                                        </InputGroup>
                                        <InputGroup>
                                            <InputGroupAddon align="inline-start">
                                                <Mail className="size-4 text-muted" />
                                            </InputGroupAddon>
                                            <InputGroupInput value="danyal" readOnly />
                                            <InputGroupAddon align="inline-end">
                                                <InputGroupText>@midnight.dev</InputGroupText>
                                            </InputGroupAddon>
                                        </InputGroup>
                                    </div>
                                </CardPreview>
                                <CardContent>
                                    <CardTitle>InputGroup</CardTitle>
                                </CardContent>
                            </Card>

                            <Card onClick={() => setActivePopup('select')}>
                                <CardPreview>
                                    <div className="w-full max-w-[210px] pointer-events-none select-none flex flex-col gap-1.5">
                                        <Field>
                                            <FieldLabel>Role</FieldLabel>
                                            <Select value="Member" onValueChange={() => { }}>
                                                <SelectTrigger className="h-9" data-popup-open="">
                                                    <SelectValue />
                                                </SelectTrigger>
                                            </Select>
                                        </Field>
                                        <PopupShell className="w-full flex flex-col">
                                            <PopupItem>
                                                <PopupItemText>Admin</PopupItemText>
                                            </PopupItem>
                                            <PopupItem>
                                                <PopupItemText>Member</PopupItemText>
                                                <PopupCheckIcon />
                                            </PopupItem>
                                            <PopupItem data-highlighted="">
                                                <PopupItemText>Viewer</PopupItemText>
                                            </PopupItem>
                                        </PopupShell>
                                    </div>
                                </CardPreview>
                                <CardContent>
                                    <CardTitle>Select</CardTitle>
                                </CardContent>
                            </Card>

                            <Card onClick={() => setActivePopup('combobox')}>
                                <CardPreview>
                                    <div className="w-full max-w-[240px] pointer-events-none select-none flex flex-col gap-1.5">
                                        <Field>
                                            <FieldLabel>Languages</FieldLabel>
                                            <Combobox
                                                multiple
                                                items={["Java", "Go", "JavaScript"]}
                                                value={["Java", "Go"]}
                                                onValueChange={() => { }}
                                            >
                                                <ComboboxChips data-popup-open="">
                                                    <ComboboxValue>
                                                        {(values: string[]) => (
                                                            <>
                                                                {values.map((value) => (
                                                                    <ComboboxChip key={value}>
                                                                        {value === "Java" && <JavaIcon className="size-3.5 shrink-0" />}
                                                                        {value === "Go" && <GoIcon className="size-3.5 shrink-0" />}
                                                                        {value === "JavaScript" && <JavaScriptIcon className="size-3.5 shrink-0" />}
                                                                        {value}
                                                                    </ComboboxChip>
                                                                ))}
                                                                <ComboboxChipsInput value="ja" onChange={() => { }} readOnly />
                                                            </>
                                                        )}
                                                    </ComboboxValue>
                                                </ComboboxChips>
                                            </Combobox>
                                        </Field>
                                        <PopupShell className="w-full flex flex-col">
                                            <PopupItem>
                                                <JavaIcon />
                                                <PopupItemText>Java</PopupItemText>
                                                <Indicator shape="square" className="ml-auto size-4.25">
                                                    <IndicatorActive iconClassName="text-white!" />
                                                </Indicator>
                                            </PopupItem>
                                            <PopupItem data-highlighted="">
                                                <JavaScriptIcon />
                                                <PopupItemText>JavaScript</PopupItemText>
                                                <Indicator shape="square" className="ml-auto size-4.25" />
                                            </PopupItem>
                                        </PopupShell>
                                    </div>
                                </CardPreview>
                                <CardContent>
                                    <CardTitle>Combobox</CardTitle>
                                </CardContent>
                            </Card>

                            <Card onClick={() => setActivePopup('radio')}>
                                <CardPreview>
                                    <FieldSet className="w-full max-w-[190px] gap-2.5! pointer-events-none select-none">
                                        <FieldLegend>Visibility</FieldLegend>
                                        <RadioGroup value="team" onValueChange={() => { }} className="gap-3">
                                            <Field orientation="horizontal">
                                                <RadioGroupItem value="public" id="prev-radio-public" />
                                                <FieldLabel htmlFor="prev-radio-public">Public</FieldLabel>
                                            </Field>
                                            <Field orientation="horizontal">
                                                <RadioGroupItem value="team" id="prev-radio-team" />
                                                <FieldLabel htmlFor="prev-radio-team">Team only</FieldLabel>
                                            </Field>
                                            <Field orientation="horizontal">
                                                <RadioGroupItem value="private" id="prev-radio-private" />
                                                <FieldLabel htmlFor="prev-radio-private">Private</FieldLabel>
                                            </Field>
                                        </RadioGroup>
                                    </FieldSet>
                                </CardPreview>
                                <CardContent>
                                    <CardTitle>Radio</CardTitle>
                                </CardContent>
                            </Card>

                            <Card onClick={() => setActivePopup('checkbox')}>
                                <CardPreview>
                                    <FieldSet className="w-full max-w-[190px] gap-2.5! pointer-events-none select-none">
                                        <FieldLegend>Email alerts</FieldLegend>
                                        <CheckboxGroup value={['security', 'mentions']} onValueChange={() => { }} className="gap-3.25">
                                            <Field orientation="horizontal">
                                                <Checkbox value="security" id="prev-cb-security" />
                                                <FieldLabel htmlFor="prev-cb-security">Security alerts</FieldLabel>
                                            </Field>
                                            <Field orientation="horizontal">
                                                <Checkbox value="mentions" id="prev-cb-mentions" />
                                                <FieldLabel htmlFor="prev-cb-mentions">Mentions</FieldLabel>
                                            </Field>
                                            <Field orientation="horizontal">
                                                <Checkbox value="digest" id="prev-cb-digest" />
                                                <FieldLabel htmlFor="prev-cb-digest">Weekly digest</FieldLabel>
                                            </Field>
                                        </CheckboxGroup>
                                    </FieldSet>
                                </CardPreview>
                                <CardContent>
                                    <CardTitle>Checkbox</CardTitle>
                                </CardContent>
                            </Card>

                            <Card onClick={() => setActivePopup('file-upload')}>
                                <CardPreview>
                                    <div className="w-full max-w-[230px] pointer-events-none select-none flex flex-col gap-2">
                                        <FileUpload className="gap-0">
                                            <FileUploadDropzone className="flex-col gap-0 text-center px-3 py-3.5 rounded-lg">
                                                <div className="mb-1.5 flex size-7 items-center justify-center rounded-md bg-white/10 p-1.5 text-foreground [&_svg]:size-full">
                                                    <UploadIcon />
                                                </div>
                                                <p className="text-xs font-medium leading-snug text-foreground">
                                                    Drop files or browse
                                                </p>
                                                <p className="mt-0.5 text-[11px] leading-snug text-secondary">
                                                    PNG, JPG, PDF
                                                </p>
                                                <p className="mt-0.5 text-[10px] leading-snug text-muted">
                                                    Up to 5 files · Max 5 MB
                                                </p>
                                            </FileUploadDropzone>
                                        </FileUpload>
                                        <Attachment size="xs" className="w-full">
                                            <AttachmentMedia extension="json" />
                                            <AttachmentContent>
                                                <AttachmentTitle>design-tokens.json</AttachmentTitle>
                                                <AttachmentDescription>JSON · 18 KB</AttachmentDescription>
                                            </AttachmentContent>
                                            <AttachmentActions>
                                                <AttachmentAction aria-label="Remove">
                                                    <XIcon />
                                                </AttachmentAction>
                                            </AttachmentActions>
                                        </Attachment>
                                    </div>
                                </CardPreview>
                                <CardContent>
                                    <CardTitle>File Upload</CardTitle>
                                </CardContent>
                            </Card>
                        </div>
                    </section>

                    {/* Actions */}
                    <section className="flex flex-col gap-5">
                        <h2 className="text-3xl font-medium text-foreground">Action Components</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                            <Card onClick={() => setActivePopup('button')}>
                                <CardPreview>
                                    <div className="grid grid-cols-2 gap-2 pointer-events-none select-none">
                                        <Button variant="primary" className="h-8.5">Primary</Button>
                                        <Button variant="secondary" className="h-8.5">Secondary</Button>
                                        <Button variant="ghost" className="h-8.5">Ghost</Button>
                                        <Button variant="destructive" className="h-8.5">Destructive</Button>
                                    </div>
                                </CardPreview>
                                <CardContent>
                                    <CardTitle>Button</CardTitle>
                                </CardContent>
                            </Card>

                            <Card onClick={() => setActivePopup('dropdown')}>
                                <CardPreview>
                                    <div className="pointer-events-none select-none flex items-start gap-2">
                                        <Button variant="secondary" className="size-8 rounded-full p-0" aria-label="Profile options">
                                            <MoreHorizontal className="size-4" />
                                        </Button>
                                        <PopupShell className="w-48 flex flex-col">
                                            <PopupItem data-highlighted="">
                                                <User />
                                                <PopupItemText>View Full Profile</PopupItemText>
                                            </PopupItem>
                                            <PopupItem>
                                                <Share2 />
                                                <PopupItemText>Share Profile</PopupItemText>
                                            </PopupItem>
                                            <PopupSeparator />
                                            <PopupItem variant="destructive">
                                                <UserMinus />
                                                <PopupItemText>Remove Friend</PopupItemText>
                                            </PopupItem>
                                            <PopupItem variant="destructive">
                                                <Ban />
                                                <PopupItemText>Block</PopupItemText>
                                            </PopupItem>
                                        </PopupShell>
                                    </div>
                                </CardPreview>
                                <CardContent>
                                    <CardTitle>Dropdown</CardTitle>
                                </CardContent>
                            </Card>

                            <Card onClick={() => setActivePopup('tabs')}>
                                <CardPreview>
                                    <div className="w-full max-w-[260px] pointer-events-none select-none">
                                        <Tabs defaultValue="npm">
                                            <TabsList>
                                                <TabsTrigger value="npm">npm</TabsTrigger>
                                                <TabsTrigger value="pnpm">pnpm</TabsTrigger>
                                                <TabsTrigger value="yarn">yarn</TabsTrigger>
                                            </TabsList>
                                            <TabsContent
                                                value="npm"
                                                className="flex items-center justify-between gap-2 rounded-lg bg-white/[0.03] inset-ring inset-ring-white/8 px-3 py-2.5 font-mono text-foreground"
                                            >
                                                <span className="truncate">
                                                    <span className="text-muted mr-1.5">$</span>
                                                    <span className="text-warning">npm</span> i @base-ui/react
                                                </span>
                                                <Copy className="size-4 text-muted shrink-0" />
                                            </TabsContent>
                                        </Tabs>
                                    </div>
                                </CardPreview>
                                <CardContent>
                                    <CardTitle>Tabs</CardTitle>
                                </CardContent>
                            </Card>
                        </div>
                    </section>

                    {/* Overlays & Feedback */}
                    <section className="flex flex-col gap-5">
                        <h2 className="text-3xl font-medium text-foreground">Overlay &amp; Feedback Components</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                            <Card onClick={() => setActivePopup('dialog')}>
                                <CardPreview>

                                </CardPreview>
                                <CardContent>
                                    <CardTitle>Dialog</CardTitle>
                                </CardContent>
                            </Card>

                            <Card onClick={() => setActivePopup('popover')}>
                                <CardPreview>
                                    <div className="pointer-events-none select-none flex flex-col items-center gap-4 ">
                                        <Button variant="secondary">
                                            <InfoIcon className="w-4.5" />
                                            Details
                                        </Button>
                                        <PopupShell className="relative flex flex-col w-72 gap-2.5 p-3.5 overflow-visible">
                                            <div
                                                data-slot="popover-carat"
                                                className="pointer-events-none absolute left-1/2 -translate-x-1/2 -top-[7px] z-10 size-3.5 rotate-45 rounded-tl-[3px] border-t border-l border-white/25 bg-[#161616]"
                                            />
                                            <div className="flex flex-col gap-1.5">
                                                <div className="font-medium leading-tight">Additional information</div>
                                                <div className="text-muted text-sm">
                                                    Popovers allow you to display rich content, such as text, images, or forms, in a floating overlay.
                                                </div>
                                            </div>
                                        </PopupShell>
                                    </div>
                                </CardPreview>
                                <CardContent>
                                    <CardTitle>Popover</CardTitle>
                                </CardContent>
                            </Card>

                            <Card onClick={() => setActivePopup('sonner')}>
                                <CardPreview>
                                    <div className="relative w-full max-w-[235px] pt-3 pointer-events-none select-none">
                                        <div className="mx-3 h-8 rounded-lg bg-[#161616]/80 inset-ring inset-ring-white/6 -mb-5 scale-95 opacity-60" />
                                        <PopupShell className="flex items-start gap-2.5 px-3 py-2.5">
                                            <CircleCheckIcon className="size-4 text-success shrink-0 mt-0.5" />
                                            <div className="flex flex-col gap-0.5 min-w-0">
                                                <span className="text-sm font-medium text-foreground leading-tight">
                                                    Changes saved
                                                </span>
                                                <span className="text-xs text-muted leading-tight truncate">
                                                    Workspace settings updated.
                                                </span>
                                            </div>
                                        </PopupShell>
                                    </div>
                                </CardPreview>
                                <CardContent>
                                    <CardTitle>Sonner</CardTitle>
                                </CardContent>
                            </Card>
                        </div>
                    </section>

                    {/* Visual & Layout */}
                    <section className="flex flex-col gap-5">
                        <h2 className="text-3xl font-medium text-foreground">Visual &amp; Layout Components</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                            <Card onClick={() => setActivePopup('badge')}>
                                <CardPreview>
                                    <div className="flex flex-col items-center justify-center gap-2 pointer-events-none select-none">
                                        <div className="flex items-center gap-1.5">
                                            <Badge variant="accent" size="base">Accent</Badge>
                                            <Badge variant="success" size="base">Success</Badge>
                                        </div>
                                        <div className="flex items-center gap-1.5">
                                            <Badge variant="slate" size="base">Slate</Badge>
                                            <Badge variant="destructive" size="base">Destructive</Badge>
                                        </div>
                                    </div>
                                </CardPreview>
                                <CardContent>
                                    <CardTitle>Badge</CardTitle>
                                </CardContent>
                            </Card>

                            <Card onClick={() => setActivePopup('separator')}>
                                <CardPreview>
                                    <div className="w-full max-w-[220px] pointer-events-none select-none flex flex-col gap-3.5">
                                        <div className="flex h-7 items-center gap-3">
                                            <div className="h-full flex-1 rounded-md bg-white/[0.05]" />
                                            <Separator orientation="vertical" />
                                            <div className="h-full flex-1 rounded-md bg-white/[0.05]" />
                                        </div>
                                        <Separator variant="text" className="text-xs">
                                            or
                                        </Separator>
                                        <div className="h-7 w-full rounded-md bg-white/[0.05]" />
                                    </div>
                                </CardPreview>
                                <CardContent>
                                    <CardTitle>Separator</CardTitle>
                                </CardContent>
                            </Card>

                            {/* <Card onClick={() => setActivePopup('spinner')}>
                                    <CardPreview>
                                        <div className="flex flex-col items-center gap-3 pointer-events-none select-none">
                                            <div className="flex items-center gap-4">
                                                <Spinner className="size-4 text-muted" />
                                                <Spinner className="size-6 text-foreground" />
                                                <Spinner className="size-7 text-accent-text" />
                                            </div>
                                            <Badge variant="accent" size="sm">
                                                <Spinner className="size-3" />
                                                Syncing
                                            </Badge>
                                        </div>
                                    </CardPreview>
                                    <CardContent>
                                        <CardTitle>Spinner</CardTitle>
                                    </CardContent>
                                </Card> */}
                        </div>
                    </section>
                </div>



            </div >

            <ButtonPopup
                open={activePopup === 'button'}
                onOpenChange={(open) => !open && setActivePopup(null)}
            />
            <InputPopup
                open={activePopup === 'input'}
                onOpenChange={(open) => !open && setActivePopup(null)}
            />
            <TextareaPopup
                open={activePopup === 'textarea'}
                onOpenChange={(open) => !open && setActivePopup(null)}
            />
            <InputGroupPopup
                open={activePopup === 'input-group'}
                onOpenChange={(open) => !open && setActivePopup(null)}
            />
            <SelectPopup
                open={activePopup === 'select'}
                onOpenChange={(open) => !open && setActivePopup(null)}
            />
            <ComboboxPopup
                open={activePopup === 'combobox'}
                onOpenChange={(open) => !open && setActivePopup(null)}
            />
            <DropdownPopup
                open={activePopup === 'dropdown'}
                onOpenChange={(open) => !open && setActivePopup(null)}
            />
            <PopoverPopup
                open={activePopup === 'popover'}
                onOpenChange={(open) => !open && setActivePopup(null)}
            />
            <RadioPopup
                open={activePopup === 'radio'}
                onOpenChange={(open) => !open && setActivePopup(null)}
            />
            <CheckboxPopup
                open={activePopup === 'checkbox'}
                onOpenChange={(open) => !open && setActivePopup(null)}
            />
            <BadgePopup
                open={activePopup === 'badge'}
                onOpenChange={(open) => !open && setActivePopup(null)}
            />
            <DialogPopup
                open={activePopup === 'dialog'}
                onOpenChange={(open) => !open && setActivePopup(null)}
            />
            <TabsPopup
                open={activePopup === 'tabs'}
                onOpenChange={(open) => !open && setActivePopup(null)}
            />
            <SeparatorPopup
                open={activePopup === 'separator'}
                onOpenChange={(open) => !open && setActivePopup(null)}
            />
            {/* <SpinnerPopup
                open={activePopup === 'spinner'}
                onOpenChange={(open) => !open && setActivePopup(null)}
            /> */}
            <FileUploadPopup
                open={activePopup === 'file-upload'}
                onOpenChange={(open) => !open && setActivePopup(null)}
            />
            <SonnerPopup
                open={activePopup === 'sonner'}
                onOpenChange={(open) => !open && setActivePopup(null)}
            />
            <ShareProjectPopup
                open={activePopup === 'database-creation'}
                onOpenChange={(open) => !open && setActivePopup(null)}
            />
            <IntegrationDialogPopup
                open={activePopup === 'integration-dialog'}
                onOpenChange={(open) => !open && setActivePopup(null)}
            />
            <BillingDialogPopup
                open={activePopup === 'billing-dialog'}
                onOpenChange={(open) => !open && setActivePopup(null)}
            />
        </div >
    )
}