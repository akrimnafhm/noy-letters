import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Inter } from "next/font/google";
import AuthProvider from "@/AuthProvider";
import MusicPlayer from "@/MusicPlayer";

const inter = Inter({
  subsets: ["latin"],
});
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "noy letters",
  description: "a quiet place for unsent thoughts.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <AuthProvider>
        <body className={`min-h-full flex flex-col ${inter.className}`}>
          <MusicPlayer />
          {children}</body>
      </AuthProvider>
    </html>
  );
}
