// frontend/src/components/layout/Navbar.jsx

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, Mail, MapPin, User, Heart, ShoppingCart } from "lucide-react";
import { cn } from "@/lib/utils";
import { SiteConfig } from "@/config/siteConfig";
import NavDrawer from "./NavDrawer";
import { useState } from "react";

const { email, location, socialLinks, navItems, callLink, displayNumber } = SiteConfig;

const Navbar = () => {
  const pathname = usePathname();
  const [cartCount] = useState(3); // This will come from Redux later

  return (
    <>

      {/* Top Contact Bar */}
      <div className="hidden lg:block border-b bg-linear-to-r from-primary/5 to-green-50/80 text-sm">
        <div className="container mx-auto py-3 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <Link
              href={callLink}
              className="flex items-center gap-2 hover:text-primary transition-all duration-300 group"
            >
              <div className="p-1.5 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                <Phone className="h-3.5 w-3.5 text-primary" />
              </div>
              <span className="font-medium text-gray-700">{displayNumber}</span>
            </Link>

            <Link
              href={`mailto:${email}`}
              className="flex items-center gap-2 hover:text-primary transition-all duration-300 group"
            >
              <div className="p-1.5 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                <Mail className="h-3.5 w-3.5 text-primary" />
              </div>
              <span className="font-medium text-gray-700">{email}</span>
            </Link>

            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-primary/10 rounded-lg">
                <MapPin className="h-3.5 w-3.5 text-primary" />
              </div>
              <span className="font-medium text-gray-700">{location}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-lg supports-backdrop-filter:bg-white/90 shadow-sm border-b border-gray-100">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-20">

            {/* Logo */}
            <div className="flex-1 md:flex-none">
              <Link href="/" className="flex items-center gap-2 group">
                <div className="relative">
                  <span className="text-2xl font-bold bg-linear-to-r from-primary to-green-600 bg-clip-text text-transparent">
                    SuperShop
                  </span>
                  <span className="absolute -top-2 -right-2 text-xs bg-primary text-white px-1.5 py-0.5 rounded-full">
                    .QA
                  </span>
                </div>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1 mx-8">
              {navItems.en.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-all duration-300 group",
                      pathname === item.href
                        ? "text-primary bg-primary/10"
                        : "text-gray-700 hover:text-primary hover:bg-primary/5"
                    )}
                  >
                    {Icon && <Icon className="h-4 w-4" />}
                    <span>{item.name}</span>

                    {/* Active Indicator */}
                    {pathname === item.href && (
                      <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1/2 h-0.5 bg-primary rounded-full"></span>
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Right Side Actions */}
            <div className="flex items-center gap-4 flex-1 justify-end">

              {/* Cart Button */}
              <Link
                href="/cart"
                className="relative hidden sm:flex items-center gap-2 bg-primary/10 hover:bg-primary/20 text-primary px-4 py-2.5 rounded-xl font-semibold transition-all duration-300 group"
              >
                <ShoppingCart className="h-6 w-6 group-hover:scale-110 transition-transform" />
              </Link>

              <Link
                href="/cart"
                className="relative hidden sm:flex items-center gap-2 bg-primary/10 hover:bg-primary/20 text-primary px-4 py-2.5 rounded-xl font-semibold transition-all duration-300 group"
              >
                <Heart className="h-6 w-6 group-hover:scale-110 transition-transform" />
              </Link>



              {/* User Actions */}
              <div className="flex items-center gap-2">
                {/* User Icon */}
                <Link
                  href="/auth/signin"
                  className="hidden md:flex items-center justify-center w-12 h-12 bg-gradient-to-br from-primary/10 to-green-100 hover:from-primary/20 hover:to-green-200 border-2 border-primary/20 rounded-xl shadow-sm hover:shadow transition-all duration-300 group relative overflow-hidden"
                  aria-label="User Account"
                >
                  <User className="h-5 w-5 text-primary group-hover:scale-110 transition-transform" />

                  {/* Hover effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                  {/* Pulse animation */}
                  <div className="absolute inset-0 border-2 border-primary/30 rounded-xl opacity-0 group-hover:opacity-100 animate-ping"></div>
                </Link>
              </div>

              {/* Mobile Menu */}
              <div className="lg:hidden">
                <NavDrawer navItems={navItems} />
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
};

export default Navbar;