// frontend/src/components/layout/NavDrawer.jsx

"use client";

import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Menu, X, ShoppingCart, User, Heart } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const NavDrawer = ({ navItems }) => {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button 
          variant="ghost" 
          size="icon"
          className="relative w-12 h-12 bg-linear-to-br from-primary/10 to-green-100 hover:from-primary/20 hover:to-green-200 border-2 border-primary/20 rounded-xl"
        >
          <Menu className="h-5 w-5 text-primary" />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-full sm:w-80 p-0">
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="p-6 border-b bg-linear-to-r from-primary/5 to-green-50">
            <div className="flex items-center justify-between">
              <span className="text-xl font-bold bg-linear-to-r from-primary to-green-600 bg-clip-text text-transparent">
                Menu
              </span>
              <Button 
                variant="ghost" 
                size="icon"
                onClick={() => setOpen(false)}
                className="hover:bg-primary/10"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="flex-1 overflow-y-auto py-6 px-4">
            <div className="space-y-1">
              {navItems?.en.map((item:never) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item?.href}
                    href={item?.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all duration-200",
                      pathname === item?.href
                        ? "bg-primary/10 text-primary"
                        : "text-gray-700 hover:bg-gray-100"
                    )}
                  >
                    {Icon && <Icon className="h-5 w-5" />}
                    <span>{item?.name}</span>
                    {pathname === item.href && (
                      <span className="ml-auto w-1.5 h-1.5 bg-primary rounded-full"></span>
                    )}
                  </Link>
                );
              })}
            </div>

            {/* Quick Actions */}
            <div className="mt-8 pt-8 border-t">
              <h3 className="text-sm font-semibold text-gray-500 mb-4 px-4">
                Quick Actions
              </h3>
              <div className="space-y-2">
                <Link
                  href="/cart"
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-700 hover:bg-gray-100 transition-all duration-200"
                >
                  <ShoppingCart className="h-5 w-5" />
                  <span>View Cart</span>
                </Link>
                <Link
                  href="/wishlist"
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-700 hover:bg-gray-100 transition-all duration-200"
                >
                  <Heart className="h-5 w-5" />
                  <span>Wishlist</span>
                </Link>
                <Link
                  href="/auth/signin"
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-700 hover:bg-gray-100 transition-all duration-200"
                >
                  <User className="h-5 w-5" />
                  <span>Sign In</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="p-6 border-t bg-gray-50">
            <p className="text-xs text-gray-500 text-center">
              © 2024 SuperShop. All rights reserved.
            </p>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default NavDrawer;