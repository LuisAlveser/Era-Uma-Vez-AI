import type { Metadata } from "next";
import { Geist } from "next/font/google";

import { Toaster } from "@/components/ui/sonner";
import CabecalhoHome from "../componentes/CabecalhoHome";
const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    title: "Era uma vez AI — histórias feitas para imaginar",
    description:
        "Histórias infantis personalizadas para ler, imaginar e sonhar juntos.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <html lang="pt-BR" className={`${geistSans.variable} h-full antialiased`}>
            <body className="min-h-full">
                <CabecalhoHome />
                {children}
                <Toaster />

            </body>

        </html>
    );
}