import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
    title: "Amulya Dsouza | AI/ML Engineer | Defense Tech Portfolio",
    description: "Portfolio of Amulya Dsouza - Undergraduate CSE Student focused on AI/ML, Autonomous Systems, and Defense Technology.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={`${inter.variable} font-sans antialiased bg-background text-foreground`}>
                <Navbar />
                {children}
            </body>
        </html>
    );
}
