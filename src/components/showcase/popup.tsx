"use client"

import * as React from "react"
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog"
import { motion } from "framer-motion"
import { Code, X } from "lucide-react"
import GithubIcon from "@/assets/icons/github.svg?react"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import { ShineEffect } from "@/components/ui/effects/shine-effect"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const POPUP_EASE = [0.22, 1, 0.36, 1] as const

const POPUP_TRANSITION = {
    duration: 0.22,
    ease: POPUP_EASE,
} as const

export type PopupProps = Pick<DialogPrimitive.Root.Props, "open" | "onOpenChange" | "children">

const Popup = DialogPrimitive.Root

function PopupOverlay({
    className,
    ...props
}: DialogPrimitive.Backdrop.Props) {
    return (
        <DialogPrimitive.Backdrop
            data-slot="showcase-popup-overlay"
            render={(backdropProps) => (
                <motion.div
                    {...(backdropProps as React.ComponentProps<typeof motion.div>)}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={POPUP_TRANSITION}
                />
            )}
            className={cn(
                "fixed inset-0 z-50 bg-black/65 backdrop-blur-md cursor-pointer",
                className
            )}
            {...props}
        />
    )
}

export interface PopupContentProps extends DialogPrimitive.Popup.Props {
    showCloseButton?: boolean
}

function PopupContent({
    className,
    children,
    showCloseButton = true,
    initialFocus = false,
    ...props
}: PopupContentProps) {
    return (
        <DialogPrimitive.Portal>
            <PopupOverlay />
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-8 lg:p-10 pointer-events-none">
                <DialogPrimitive.Popup
                    data-slot="showcase-popup-content"
                    initialFocus={initialFocus}
                    render={(popupProps) => (
                        <motion.div
                            {...(popupProps as React.ComponentProps<typeof motion.div>)}
                            initial={{ opacity: 0, scale: 0.97 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={POPUP_TRANSITION}
                        />
                    )}
                    className={cn(
                        "relative pointer-events-auto outline-none",
                        "w-full max-w-[80vw] h-[90vh] max-h-[920px]",
                        "rounded-2xl bg-card border border-white/10 text-foreground flex flex-col lg:flex-row overflow-hidden",
                        className
                    )}
                    {...props}
                >
                    {children}
                    {showCloseButton && (
                        <PopupClose className="absolute top-4 right-4 sm:top-5 sm:right-5 lg:top-6 lg:right-6" />
                    )}
                </DialogPrimitive.Popup>
            </div>
        </DialogPrimitive.Portal>
    )
}

function PopupClose({
    className,
    children,
    ...props
}: DialogPrimitive.Close.Props) {
    return (
        <DialogPrimitive.Close
            data-slot="showcase-popup-close"
            aria-label="Close"
            className={cn(
                "cursor-pointer inline-flex items-center justify-center size-9 rounded-full",
                "bg-white/5 hover:bg-white/10 text-muted hover:text-foreground border border-border hover:border-white/15",
                "backdrop-blur-sm",
                className
            )}
            {...props}
        >
            {children ?? <X className="size-4" />}
        </DialogPrimitive.Close>
    )
}

const GITHUB_BLOB_BASE = "https://github.com/midnight-developments/md-ui/blob/main"

export interface PopupPreviewProps extends React.ComponentProps<"div"> {
    sourcePath?: string
    previewPath?: string
}

const floatingLinkClass = cn(
    buttonVariants({ variant: "secondary" }),
    "pointer-events-auto"
)

function PopupPreview({
    className,
    children,
    sourcePath,
    previewPath,
    ...props
}: PopupPreviewProps) {
    return (
        <div
            data-slot="showcase-popup-preview"
            className={cn(
                "flex-1 min-w-0 flex flex-col p-6 md:p-8 lg:p-10",
                "border-b lg:border-b-0 lg:border-r border-border",
                "bg-white/[0.01] overflow-y-auto min-h-[320px] lg:min-h-0",
                className
            )}
            {...props}
        >
            <div className="w-full flex justify-center my-auto">
                {children}
            </div>
            {(sourcePath || previewPath) && (
                <div className="sticky bottom-0 z-10 flex flex-wrap items-center justify-center gap-2 pt-4 pointer-events-none">
                    {sourcePath && (
                        <a
                            href={`${GITHUB_BLOB_BASE}/${sourcePath}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={floatingLinkClass}
                        >
                            <ShineEffect start={25} end={100} opacity={0.15} />
                            <GithubIcon aria-hidden="true" className="size-4 fill-current shrink-0" />
                            <span>Component Source</span>
                        </a>
                    )}
                    {previewPath && (
                        <a
                            href={`${GITHUB_BLOB_BASE}/${previewPath}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={floatingLinkClass}
                        >
                            <ShineEffect start={25} end={100} opacity={0.15} />
                            <Code aria-hidden="true" className="size-4 shrink-0" />
                            <span>Preview Code</span>
                        </a>
                    )}
                </div>
            )}
        </div>
    )
}

function PopupDetails({ className, children, ...props }: React.ComponentProps<"div">) {
    return (
        <div
            data-slot="showcase-popup-details"
            className={cn(
                "flex-1 min-w-0 flex flex-col p-6 md:p-10 lg:p-12 overflow-y-auto no-scrollbar gap-4",
                className
            )}
            {...props}
        >
            {children}
        </div>
    )
}

function PopupTitle({ className, ...props }: DialogPrimitive.Title.Props) {
    return (
        <DialogPrimitive.Title
            data-slot="showcase-popup-title"
            className={cn(
                "text-3xl sm:text-4xl font-semibold text-foreground leading-tight pr-8 sm:pr-10",
                className
            )}
            {...props}
        />
    )
}

function PopupDescription({ className, ...props }: DialogPrimitive.Description.Props) {
    return (
        <DialogPrimitive.Description
            data-slot="showcase-popup-description"
            className={cn(
                "text-base sm:text-lg text-muted leading-normal",
                className
            )}
            {...props}
        />
    )
}

export interface KeyboardInteraction {
    keys: React.ReactNode
    description: string
}

export interface PopupKeyboardInteractionsProps extends React.ComponentProps<"div"> {
    title?: string
    items: KeyboardInteraction[]
}

function PopupKeyboardInteractions({
    className,
    title = "Keyboard interactions",
    items,
    ...props
}: PopupKeyboardInteractionsProps) {
    return (
        <div
            data-slot="showcase-popup-keyboard-interactions"
            className={cn(title ? "mt-4" : "mt-1", "flex flex-col gap-3", className)}
            {...props}
        >
            <h3 className="text-2xl font-medium text-foreground">{title}</h3>
            <div className="rounded-xl border border-border bg-white/[0.02] divide-y divide-white/8">
                {items.map((item, idx) => (
                    <div
                        key={idx}
                        className="grid grid-cols-[minmax(140px,180px)_1fr] items-start justify-items-start gap-4 px-4 py-3"
                    >
                        {item.keys}
                        <p className="text-sm sm:text-base text-secondary leading-relaxed">
                            {item.description}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    )
}

export interface PropRow {
    prop: string
    value?: string
    required?: boolean
    type: string
    default?: string
    description: string
}

export type ApiNode =
    | {
        component: string
        props?: PropRow[]
        children?: ApiNode[]
        text?: string
    }
    | {
        space: true
    }
    | {
        comment: string
    }
    | {
        code: string
        children?: ApiNode[]
        close?: string
    }

export interface ApiVariant {
    value: string
    label: string
    nodes: ApiNode[]
}

export interface PopupApiReferenceProps extends React.ComponentProps<"div"> {
    title?: string
    nodes?: ApiNode[]
    variants?: ApiVariant[]
}

const API_CHIP_CLASS =
    "rounded-md bg-white/[0.05] w-fit border border-border px-1.5 py-0.75   leading-none font-mono  text-secondary"

function ApiPropPopover({ item }: { item: PropRow }) {
    return (
        <Popover>
            <PopoverTrigger
                openOnHover
                delay={0}
                closeDelay={0}
                className="font-mono text-symbol hover:underline underline-offset-4 cursor-pointer outline-none focus-visible:focus-ring rounded-xs"
            >
                {item.prop}
                {item.value && <span className="text-muted">={item.value}</span>}
            </PopoverTrigger>
            <PopoverContent showCarat side="top" className="w-80 gap-2 p-3.5 text-sm">
                <div className="flex flex-wrap items-center gap-2">
                    <code className="font-mono font-medium text-symbol">{item.prop}</code>
                    <code className={API_CHIP_CLASS}>{item.type}</code>
                    {item.required && (
                        <Badge variant="warning" size="xs">
                            Required
                        </Badge>
                    )}
                </div>
                <p className="text-secondary leading-relaxed">{item.description}</p>
                {item.default && (
                    <span className="text-muted">
                        Default: <code className="font-mono text-secondary">{item.default}</code>
                    </span>
                )}
            </PopoverContent>
        </Popover>
    )
}

function ApiTagName({ name }: { name: string }) {
    return <span className="text-type">{name}</span>
}

function ApiNodeTree({ node, depth = 0 }: { node: ApiNode; depth?: number }) {
    const indent = { paddingLeft: `${depth * 18}px` }

    if ("space" in node) {
        return <div className="h-2.5" aria-hidden="true" />
    }

    if ("comment" in node) {
        return (
            <div style={indent} className="whitespace-nowrap text-muted/75 italic -mb-1.75">
                // {node.comment}
            </div>
        )
    }

    if ("code" in node) {
        return (
            <>
                <div style={indent} className="whitespace-nowrap text-secondary">
                    {node.code}
                </div>
                {node.children?.map((child, idx) => (
                    <ApiNodeTree key={idx} node={child} depth={depth + 1} />
                ))}
                {node.close && (
                    <div style={indent} className="whitespace-nowrap text-secondary">
                        {node.close}
                    </div>
                )}
            </>
        )
    }

    const hasChildren = Boolean(node.children?.length)

    const openTag = (
        <>
            <span className="text-muted">&lt;</span>
            <ApiTagName name={node.component} />
            {node.props?.length ? (
                <span className="inline-flex flex-nowrap items-center gap-1.5 ml-1.5 align-baseline">
                    {node.props.map((item) => (
                        <ApiPropPopover key={item.prop} item={item} />
                    ))}
                </span>
            ) : null}
        </>
    )

    const closeTag = (
        <>
            <span className="text-muted">&lt;/</span>
            <ApiTagName name={node.component} />
            <span className="text-muted">&gt;</span>
        </>
    )

    if (!hasChildren) {
        return (
            <div style={indent} className="whitespace-nowrap">
                {openTag}
                {node.text ? (
                    <>
                        <span className="text-muted">&gt;</span>
                        <span className="text-secondary mx-1.5">{node.text}</span>
                        {closeTag}
                    </>
                ) : (
                    <span className="text-muted"> /&gt;</span>
                )}
            </div>
        )
    }

    return (
        <>
            <div style={indent} className="whitespace-nowrap">
                {openTag}
                <span className="text-muted">&gt;</span>
            </div>
            {node.children!.map((child, idx) => (
                <ApiNodeTree key={idx} node={child} depth={depth + 1} />
            ))}
            <div style={indent} className="whitespace-nowrap">
                {closeTag}
            </div>
        </>
    )
}

function ApiCodeBlock({ nodes }: { nodes: ApiNode[] }) {
    return (
        <div className="rounded-xl border border-border bg-white/[0.02] p-4 font-mono text-sm leading-7 overflow-x-auto flex flex-col gap-0.5">
            {nodes.map((node, idx) => (
                <ApiNodeTree key={idx} node={node} />
            ))}
        </div>
    )
}

function PopupApiReference({
    className,
    title = "API Reference",
    nodes,
    variants,
    ...props
}: PopupApiReferenceProps) {
    return (
        <div
            data-slot="showcase-popup-api-reference"
            className={cn("mt-4 flex flex-col gap-3", className)}
            {...props}
        >
            <div className="flex flex-col gap-1">
                <h3 className="text-2xl font-medium text-foreground">{title}</h3>
                <p className="text-muted">
                    Hover or click any prop to inspect its type, values, and default.
                </p>
            </div>
            {variants?.length ? (
                <Tabs defaultValue={variants[0].value}>
                    <TabsList>
                        {variants.map((variant) => (
                            <TabsTrigger key={variant.value} value={variant.value}>
                                {variant.label}
                            </TabsTrigger>
                        ))}
                    </TabsList>
                    {variants.map((variant) => (
                        <TabsContent key={variant.value} value={variant.value}>
                            <ApiCodeBlock nodes={variant.nodes} />
                        </TabsContent>
                    ))}
                </Tabs>
            ) : (
                nodes && <ApiCodeBlock nodes={nodes} />
            )}
        </div>
    )
}

export {
    Popup,
    PopupOverlay,
    PopupContent,
    PopupClose,
    PopupPreview,
    PopupDetails,
    PopupTitle,
    PopupDescription,
    PopupKeyboardInteractions,
    PopupApiReference,
}
