import "react"

// Allows CSS custom properties in `style` without a type assertion.
declare module "react" {
  interface CSSProperties {
    [property: `--${string}`]: string | number | undefined
  }
}
