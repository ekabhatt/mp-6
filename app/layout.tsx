import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "OAuth Demo",
    description: "CS391 OAuth MP-6",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <html lang="en">
            <body>{children}</body>
        </html>
    );
}
