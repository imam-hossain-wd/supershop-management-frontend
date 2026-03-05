import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import StoreProvider from "@/Providers/StoreProviders";
import Navbar from "@/components/shared/Navbar/Navbar";
import { BottomNav } from "@/components/shared/Navbar/BottomNav";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Super Shop Company Management Web App",
  description: "Super Shop Company Management Web App",
};



export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <div>
          <StoreProvider>
            <Navbar />
            <BottomNav />
            {children}
          </StoreProvider>
        </div>
      </body>
    </html>
  );
}
