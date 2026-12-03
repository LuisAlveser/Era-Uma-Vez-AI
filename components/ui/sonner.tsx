"use client"

import { useTheme } from "next-themes"
import { Toaster as Sonner, type ToasterProps } from "sonner"
import { CircleCheckIcon, InfoIcon, TriangleAlertIcon, OctagonXIcon, Loader2Icon } from "lucide-react"

const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = "system" } = useTheme()

  return (
    <Sonner
      theme={theme as ToasterProps["theme"]}
      className="toaster group"
      icons={{
        success: <CircleCheckIcon className="size-4 text-[#233a32]" />,
        info: <InfoIcon className="size-4 text-[#233a32]" />,
        warning: <TriangleAlertIcon className="size-4 text-[#233a32]" />,
        error: <OctagonXIcon className="size-4 text-red-600" />,
        loading: <Loader2Icon className="size-4 animate-spin text-[#233a32]" />,
      }}
      style={
        {
          "--normal-bg": "var(--popover)",
          "--normal-text": "var(--popover-foreground)",
          "--normal-border": "var(--border)",
          "--border-radius": "var(--radius)",
        } as React.CSSProperties
      }
      toastOptions={{
        classNames: {
          success: "!bg-amber-50 !text-[#233a32] !border-[#dce8d9] font-serif",
          error: "!bg-amber-50 !text-red-600 !border-[#dce8d9] font-serif",
        },
      }}
      {...props}
    />
  )
}

export { Toaster }
