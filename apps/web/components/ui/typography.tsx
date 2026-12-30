import type { ComponentProps } from "react"

import { cn } from "@/lib/utils"

export function H1({ className, ...props }: ComponentProps<"h1">) {
  return <h1 className={cn("type-h1", className)} {...props} />
}

export function H2({ className, ...props }: ComponentProps<"h2">) {
  return <h2 className={cn("type-h2", className)} {...props} />
}

export function H3({ className, ...props }: ComponentProps<"h3">) {
  return <h3 className={cn("type-h3", className)} {...props} />
}

export function H4({ className, ...props }: ComponentProps<"h4">) {
  return <h4 className={cn("type-h4", className)} {...props} />
}

export function H5({ className, ...props }: ComponentProps<"h5">) {
  return <h5 className={cn("type-h5", className)} {...props} />
}

export function H6({ className, ...props }: ComponentProps<"h6">) {
  return <h6 className={cn("type-h6", className)} {...props} />
}

export function BodyText({ className, ...props }: ComponentProps<"p">) {
  return <p className={cn("type-body", className)} {...props} />
}

export function MutedText({ className, ...props }: ComponentProps<"p">) {
  return (
    <BodyText className={cn("text-muted-foreground", className)} {...props} />
  )
}
