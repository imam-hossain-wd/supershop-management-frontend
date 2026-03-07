

"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutGrid, // for categories
  ShoppingBag, // for quick shop
  Search, // for search
  ShoppingCart, // for cart
  User,
  Heart, // for account
} from "lucide-react";
import { cn } from "@/lib/utils";


interface BottomNavProps {
  className?: string;
  cartCount?: number;
}

export function BottomNav({ className, cartCount = 0 }: BottomNavProps) {
  const pathname = usePathname();
  const [activeItem, setActiveItem] = useState(pathname);

  const menuItems = [
    {
      name: "Categories",
      href: "/categories",
      icon: LayoutGrid,
      color: "primary"
    },
    {
      name: "Quick Shop",
      href: "/products",
      icon: ShoppingBag,
      color: "primary"
    },
    {
      name: "Search",
      href: "/search",
      icon: Search,
      color: "primary",
      badge: cartCount
    },
    {
      name: "Wishlist",
      href: "/cart",
      icon: Heart,
      color: "primary",
      badge: cartCount
    },
    {
      name: "Cart",
      href: "/cart",
      icon: ShoppingCart,
      color: "primary",
      badge: cartCount
    },
    {
      name: "Account",
      href: "/auth/signin",
      icon: User,
      color: "primary"
    }
  ];

  const handleItemClick = (href: string) => {
    setActiveItem(href);
  };

  const isActive = (href: string) => {
    return pathname === href || pathname?.startsWith(href + '/');
  };


  return (
    <>
      {/* Spacer for fixed bottom nav */}
      <div className="h-20 md:hidden" />

      {/* Bottom Navigation Container */}
      <nav className={cn(
        "fixed bottom-0 left-0 right-0 z-50 md:hidden",
        "h-20",
        "bg-white/95 backdrop-blur-lg",
        "border-t border-gray-100",
        "shadow-[0_-4px_20px_rgba(0,0,0,0.05)]",
        "safe-bottom",
        className
      )}>

        {/* Inner Container */}
        <div className="relative h-full flex items-center justify-around px-2">

          {menuItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);

            // Center item (Search) gets special styling
            if (item?.isCenter) {
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => handleItemClick(item.href)}
                  className="relative group -mt-8"
                >
                  {/* Center Button Container */}
                  <div className={cn(
                    "relative",
                    "transition-transform duration-300",
                    "group-hover:scale-110",
                    active && "scale-105"
                  )}>
                    {/* Glow Effect */}
                    <div className={cn(
                      "absolute -inset-2 rounded-full",
                      "bg-primary/20",
                      "blur-md",
                      "opacity-0 group-hover:opacity-100",
                      "transition-opacity duration-300"
                    )} />

                    {/* Main Button */}
                    <div className={cn(
                      "relative w-16 h-16 rounded-2xl",
                      "bg-linear-to-br from-primary to-green-600",
                      "shadow-lg",
                      "flex items-center justify-center",
                      "border-2 border-white",
                      "group-hover:shadow-xl",
                      "transition-all duration-300",
                      active && "ring-4 ring-primary/30"
                    )}>
                      <Icon className="w-7 h-7 text-black" />
                    </div>
                  </div>

                  {/* Label - Hidden for center button to keep clean design */}
                  <span className="sr-only -mt-4">{item.name}</span>
                </Link>
              );
            }

            // Regular menu items
            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => handleItemClick(item.href)}
                className="relative group flex flex-col items-center justify-center gap-1"
              >
                {/* Icon Container */}
                <div className={cn(
                  "relative w-12 h-12 rounded-xl",
                  "flex items-center justify-center",
                  "transition-all duration-300",
                  active
                    ? "bg-primary text-white"
                    : "text-gray-500 group-hover:text-primary group-hover:bg-primary/5"
                )}>
                  <Icon className={cn(
                    "w-5 h-5 transition-transform duration-300",
                    "group-hover:scale-110",
                    active && "scale-110"
                  )} />

                  {/* Badge for Cart */}
                  {item.name === "Cart" && cartCount > 0 && (
                    <span className={cn(
                      "absolute -top-1 -right-1",
                      "min-w-[18px] h-[18px]",
                      "bg-red-500 text-white",
                      "text-[10px] font-bold",
                      "flex items-center justify-center",
                      "rounded-full",
                      "border border-white",
                      "animate-pulse"
                    )}>
                      {cartCount > 9 ? '9+' : cartCount}
                    </span>
                  )}

                  {/* Active Indicator Dot */}
                  {active && (
                    <span className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-primary rounded-full" />
                  )}
                </div>

                {/* Label */}
                <span className={cn(
                  "text-[10px] font-medium",
                  "transition-colors duration-300",
                  active ? "text-primary" : "text-gray-500 group-hover:text-primary"
                )}>
                  {item.name}
                </span>
              </Link>
            );
          })}
        </div>

        {/* Decorative Elements */}
        <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

        {/* Safe Area Handle (for iOS) */}
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
          <div className="w-12 h-1.5 bg-gray-300 rounded-full" />
        </div>
      </nav>
    </>
  );
}