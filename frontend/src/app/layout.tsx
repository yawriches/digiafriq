import type { Metadata } from "next"
import "./globals.css"
import "./fonts.css"
import { ConditionalLayout } from "@/components/ConditionalLayout"

export const metadata: Metadata = {
  title: {
    default: "Digiafriq - Learn Digital Skills, Earn Affiliate Income",
    template: "%s | Digiafriq",
  },
  description:
    "Digiafriq empowers individuals to learn high-demand digital skills and earn 100% commission through our affiliate network.",
  icons: {
    icon: '/digiafriqlogo.png',
    apple: '/digiafriqlogo.png',
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
    userScalable: false,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen flex flex-col">
        <ConditionalLayout>{children}</ConditionalLayout>
      </body>
    </html>
  )
}
