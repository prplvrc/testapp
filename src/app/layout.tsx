import type { Metadata } from "next";
import { Geist, Geist_Mono, Poppins } from "next/font/google";
import { FaCalendarCheck, FaSchoolFlag } from "react-icons/fa6";
import { HiHome } from "react-icons/hi2";
import { MdSpaceDashboard } from "react-icons/md";
import "./globals.css";
import Link from "next/link";
import { FaCalendarMinus } from "react-icons/fa";
import { BiSolidCalendarEvent } from "react-icons/bi";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"], // choose what you need
});

export const metadata: Metadata = {
  title: "Event Management System",
  description: "Manage your events efficiently",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${poppins.variable} antialiased`}
      >
        <header className="text-white w-full h-14 flex items-center justify-between px-2 bg-gradient-to-r from-lime-400 to-green-800">
          <div>
            <div className="flex items-center gap-0.5">
              <FaSchoolFlag className="h-10 w-10 text-white text-sm font-bold px-2 flex justify" /> 
              <h1 className="text-sm font-bold mt-1">College EMS</h1>
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2 justify-between pr-2.5">
              <div className="flex items-center gap-1">
                <Link href="/" className="flex items-center text-sm font-bold mt-1">
                <HiHome className="h-6.5 w-6.5 text-white mr-1"/>Home</Link>
              </div>
              <div className="flex items-center gap-1">
                <Link href="/events" className="flex items-center text-sm font-bold mt-1">
                <BiSolidCalendarEvent  className="h-6.5 w-6.5 text-white mr-1"/>Events</Link>
              </div>
              <div className="flex items-center gap-1">
                <Link href="/dashboard" className="flex items-center text-sm font-bold mt-1">
                <MdSpaceDashboard className="h-6.5 w-6.5 text-white mr-1"/>Dashboard</Link>
              </div>
            </div>
          </div>  
          </header>
        {children}
      </body>
    </html>
  );
}
