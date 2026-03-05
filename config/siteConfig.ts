// frontend/src/config/siteConfig.ts

import { 
  Facebook, 
  Instagram, 
  Mail, 
  MapPin, 
  Phone, 
  Twitter, 
  Youtube,
  Home,
  ShoppingBag,
  Grid,
  Info,
  Phone as PhoneIcon,
  FileText,
  ShoppingCart,
  User,
  Heart,
  Settings
} from "lucide-react";

export const SiteConfig = {
  // Basic Info
  authorName: "Abul Kashem Fazlul Haque",
  brandName: "SuperShop",
  url: "https://supershop.com",
  email: "support@supershop.com",
  description: "Your one-stop online supermarket for fresh groceries, daily essentials, and household items with fast delivery.",
  displayNumber: "+880 1817-536363",
  callLink: "tel:+8801817536363",
  whatsappLink: "https://wa.me/8801817536363",
  location: "Dhaka, Bangladesh, 1207",
  city: "Dhaka",
  country: "Bangladesh",
  
  // Navigation Menu Items (Updated for Supershop)
  navItems: {
    en: [
      { name: "Home", href: "/", icon: Home },
      { name: "Shop", href: "/products", icon: ShoppingBag },
      { name: "Categories", href: "/categories", icon: Grid },
      { name: "About", href: "/about", icon: Info },
      { name: "Contact", href: "/contact", icon: PhoneIcon },
      { name: "Blog", href: "/blog", icon: FileText },
      { name: "Cart", href: "/cart", icon: ShoppingCart }
    ],
    bn: [
      { name: "হোম", href: "/", icon: Home },
      { name: "পণ্যের দোকান", href: "/products", icon: ShoppingBag },
      { name: "বিভাগসমূহ", href: "/categories", icon: Grid },
      { name: "আমাদের সম্পর্কে", href: "/about", icon: Info },
      { name: "যোগাযোগ", href: "/contact", icon: PhoneIcon },
      { name: "ব্লগ", href: "/blog", icon: FileText },
      { name: "কার্ট", href: "/cart", icon: ShoppingCart }
    ]
  },

  // Footer Links
  footerLinks: [
    { title: "About Us", href: "/about" },
    { title: "Contact", href: "/contact" },
    { title: "Blog", href: "/blog" },
    { title: "Privacy Policy", href: "/privacy" },
    { title: "Terms & Conditions", href: "/terms" },
    { title: "FAQs", href: "/faqs" },
    { title: "Sitemap", href: "/sitemap.xml" },
  ],

  // Social Media Links
  socialLinks: [
    { name: "Facebook", icon: Facebook, href: "https://facebook.com/supershop" },
    { name: "Instagram", icon: Instagram, href: "https://instagram.com/supershop" },
    { name: "Twitter", icon: Twitter, href: "https://twitter.com/supershop" },
    { name: "YouTube", icon: Youtube, href: "https://youtube.com/supershop" },
  ],

  // Contact Information
  contactLinks: [
    { name: "Address", icon: MapPin, href: "/location" },
    { name: "Phone", icon: Phone, href: "tel:+8801817536363" },
    { name: "Email", icon: Mail, href: "mailto:support@supershop.com" },
  ],

  // Shop Categories
  shopCategories: [
    { name: "Fruits & Vegetables", href: "/categories/fruits-vegetables" },
    { name: "Dairy & Eggs", href: "/categories/dairy-eggs" },
    { name: "Meat & Fish", href: "/categories/meat-fish" },
    { name: "Bakery & Snacks", href: "/categories/bakery-snacks" },
    { name: "Beverages", href: "/categories/beverages" },
    { name: "Household", href: "/categories/household" },
    { name: "Personal Care", href: "/categories/personal-care" },
    { name: "Baby Care", href: "/categories/baby-care" },
  ],

  // Quick Links for Dashboard
  dashboardLinks: [
    { name: "Dashboard", href: "/dashboard", icon: Home },
    { name: "Orders", href: "/dashboard/orders", icon: ShoppingBag },
    { name: "Profile", href: "/dashboard/profile", icon: User },
    { name: "Wishlist", href: "/dashboard/wishlist", icon: Heart },
    { name: "Settings", href: "/dashboard/settings", icon: Settings }
  ],

  // Features
  features: [
    {
      title: "Free Delivery",
      description: "Free delivery on orders above ৳1000",
      icon: "🚚"
    },
    {
      title: "24/7 Support",
      description: "Round the clock customer support",
      icon: "📞"
    },
    {
      title: "Secure Payment",
      description: "100% secure payment gateway",
      icon: "🔒"
    },
    {
      title: "Fresh Products",
      description: "Guaranteed fresh quality items",
      icon: "🥬"
    }
  ],

  // Payment Methods
  paymentMethods: [
    { name: "bKash", icon: "/icons/bkash.png" },
    { name: "Nagad", icon: "/icons/nagad.png" },
    { name: "Rocket", icon: "/icons/rocket.png" },
    { name: "Visa", icon: "/icons/visa.png" },
    { name: "Mastercard", icon: "/icons/mastercard.png" },
    { name: "Cash on Delivery", icon: "/icons/cod.png" }
  ]
};

// Type for navigation items
export type NavItem = {
  name: string;
  href: string;
  icon?: any; // Lucide icon type
};

// Export types
export type SiteConfigType = typeof SiteConfig;