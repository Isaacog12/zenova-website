import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
export const metadata: Metadata = { title: "Zenova OS — A New Era of Computing", description: "Explore Zenova OS: an experimental Debian 13 desktop with an original app suite, custom GNOME experience and guided installer.", icons: { icon: "/assets/zenova.svg" }, openGraph: { title: "Zenova OS — A New Era of Computing", description: "An experimental Debian 13 desktop, thoughtfully designed as one system.", images: ["/assets/wallpapers/full/zenova-signature.jpg"], type: "website" } };
export const viewport: Viewport = { themeColor: "#0b0d1a", colorScheme: "dark" };
export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
