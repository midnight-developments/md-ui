import type * as React from "react"
import { cn } from "@/lib/utils"
import { GrainEffect } from "../ui/effects/grain-effect"

export function ShowcaseBackground({
    className,
    ...props
}: React.ComponentProps<"div">) {
    return (
        <div
            aria-hidden="true"
            inert={true}
            data-slot="showcase-background"
            className={cn(
                "relative pointer-events-none select-none fixed inset-0 -z-10 bg-background",
                className
            )}
            {...props}
        >
            <div className="absolute top-0 left-1/3 -translate-x-1/2 -translate-y-1/2 aspect-1/1 w-100 -rotate-20 bg-[rgb(102,99,97)] blur-[300px]"></div>
            <GrainEffect opacity={1} grainSize={0.1} blendMode="overlay"></GrainEffect>
        </div>
    )
}

