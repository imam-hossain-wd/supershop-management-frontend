// frontend/src/components/home/hero-carousel.jsx

"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, ShoppingBag, Clock, Truck, Star, Sparkles, Van } from "lucide-react";
import { cn } from "@/lib/utils";

const slides = [
  {
    id: 1,
    title: "Fresh Groceries",
    subtitle: "Delivered to Your Doorstep",
    description: "Shop from 1000+ fresh products with same-day delivery in Dhaka",
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=2074&auto=format&fit=crop",
    mobileImage: "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=800&auto=format&fit=crop",
    cta: {
      primary: { text: "Shop Now", href: "/products" },
      secondary: { text: "View Categories", href: "/categories" }
    },
    bgColor: "bg-black/70",
    // bgColor: "from-emerald-900/90 to-green-800/90",
    textColor: "text-white",
    badge: "Weekend Sale",
    discount: "20% OFF"
  },
  {
    id: 2,
    title: "Farm Fresh",
    subtitle: "Direct from Local Farmers",
    description: "Support local farmers with our farm-to-table collection",
    image: "https://images.unsplash.com/photo-1488459716781-31db52582fe9?q=80&w=2070&auto=format&fit=crop",
    mobileImage: "https://images.unsplash.com/photo-1488459716781-31db52582fe9?q=80&w=800&auto=format&fit=crop",
    cta: {
      primary: { text: "Explore", href: "/products?category=fresh" },
      secondary: { text: "Learn More", href: "/about" }
    },
    // bgColor: "from-amber-900/90 to-orange-800/90",
      bgColor: "bg-black/70",
    textColor: "text-black",
    badge: "Farm Fresh",
    discount: "15% OFF"
  },
  {
    id: 3,
    title: "Daily Essentials",
    subtitle: "Everything You Need",
    description: "From dairy to household items, we've got you covered",
    image: "https://images.unsplash.com/photo-1604719311686-9c897e1194f2?q=80&w=2070&auto=format&fit=crop",
    mobileImage: "https://images.unsplash.com/photo-1604719311686-9c897e1194f2?q=80&w=800&auto=format&fit=crop",
    cta: {
      primary: { text: "Shop Essentials", href: "/products?category=essentials" },
      secondary: { text: "Best Sellers", href: "/products?sort=best-selling" }
    },
    // bgColor: "from-blue-900/90 to-indigo-800/90",
      bgColor: "bg-black/70",
    textColor: "text-black",
    badge: "Best Price",
    discount: "Up to 30%"
  }
];

const features = [
  { icon: Truck, text: "Free Delivery", subtext: "On orders above ৳1000" },
  { icon: Clock, text: "30 Min Delivery", subtext: "In selected areas" },
  { icon: Star, text: "100% Fresh", subtext: "Quality guaranteed" },
  { icon: Van, text: "Same Day Delivery", subtext: "Get same day delivery" }
];

export function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  // Auto-play
  useEffect(() => {
    if (!isAutoPlaying) return;

    const timer = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => clearInterval(timer);
  }, [isAutoPlaying, nextSlide]);

  // Touch handlers for mobile swipe
  const handleTouchStart = (e) => {
    setTouchStart(e.targetTouches[0].clientX);
    setIsAutoPlaying(false);
  };

  const handleTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe) {
      nextSlide();
    }
    if (isRightSwipe) {
      prevSlide();
    }

    setTouchStart(null);
    setTouchEnd(null);
    setTimeout(() => setIsAutoPlaying(true), 3000);
  };

  // Pause auto-play on hover
  const pauseAutoPlay = () => setIsAutoPlaying(false);
  const resumeAutoPlay = () => setIsAutoPlaying(true);

  return (
    <section className="relative w-full overflow-hidden bg-gray-50">
      {/* Main Carousel Container */}
      <div 
        className="relative h-112.5 w-full"
        onMouseEnter={pauseAutoPlay}
        onMouseLeave={resumeAutoPlay}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {/* Slides */}
        <div className="relative h-full w-full">
          {slides.map((slide, index) => (
            <div
              key={slide.id}
              className={cn(
                "absolute inset-0 h-full w-full transition-all duration-700 ease-in-out",
                index === currentSlide 
                  ? "opacity-100 translate-x-0" 
                  : index < currentSlide 
                    ? "opacity-0 -translate-x-full" 
                    : "opacity-0 translate-x-full"
              )}
            >
              {/* Background Image with Overlay */}
              <div className="absolute inset-0">
                <Image
                  src={slide.image}
                  alt={slide.title}
                  fill
                  priority={index === 0}
                  className="object-cover"
                  sizes="100vw"
                  quality={90}
                />
                <div className={cn(
                  "absolute inset-0 bg-gradient-to-r",
                  slide.bgColor
                )} />
              </div>

              {/* Content */}
              <div className="relative h-full container mx-auto px-4 sm:px-6 flex items-center">
                <div className="max-w-2xl text-white">
                  {/* Badge */}
                  <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6 animate-fade-in-up">
                    <Sparkles className="w-4 h-4" />
                    <span className="text-sm font-medium">{slide.badge}</span>
                    <span className="w-px h-4 bg-white/30" />
                    <span className="text-sm font-bold">{slide.discount}</span>
                  </div>

                  {/* Title with gradient animation */}
                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 animate-slide-up">
                    {slide.title}
                    <span className="block text-2xl sm:text-3xl lg:text-4xl font-light mt-2 text-white/90">
                      {slide.subtitle}
                    </span>
                  </h1>

                  {/* Description */}
                  <p className="text-base sm:text-lg text-white/80 mb-8 max-w-lg animate-slide-up animation-delay-200">
                    {slide.description}
                  </p>

                  {/* CTA Buttons */}
                  <div className="flex flex-wrap gap-4 animate-slide-up animation-delay-400">
                    <Link
                      href={slide.cta.primary.href}
                      className="group relative overflow-hidden bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 hover:shadow-2xl hover:scale-105 active:scale-95"
                    >
                      <span className="relative z-10 flex items-center gap-2">
                        {slide.cta.primary.text}
                        <ShoppingBag className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                      </span>
                      <span className="absolute inset-0 bg-linear-to-r from-white/0 via-white/20 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                    </Link>
                    
                    <Link
                      href={slide.cta.secondary.href}
                      className="group bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white px-8 py-4 rounded-xl font-semibold text-lg border border-white/30 transition-all duration-300 hover:scale-105 active:scale-95"
                    >
                      {slide.cta.secondary.text}
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 border border-white/30 z-20 group"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-6 h-6 group-hover:-translate-x-0.5 transition-transform" />
        </button>

        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 border border-white/30 z-20 group"
          aria-label="Next slide"
        >
          <ChevronRight className="w-6 h-6 group-hover:translate-x-0.5 transition-transform" />
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-20">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={cn(
                "transition-all duration-300 rounded-full",
                index === currentSlide
                  ? "w-12 h-3 bg-primary"
                  : "w-3 h-3 bg-white/50 hover:bg-white/80"
              )}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Features Bar */}
      <div className="bg-white border-b border-gray-100 py-4">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 transition-colors group"
                >
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{feature.text}</h3>
                    <p className="text-sm text-gray-500">{feature.subtext}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Custom Animations */}
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(50px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in-up {
          animation: fadeInUp 0.8s ease-out forwards;
        }

        .animate-slide-up {
          animation: slideUp 0.8s ease-out forwards;
          opacity: 0;
        }

        .animation-delay-200 {
          animation-delay: 0.2s;
        }

        .animation-delay-400 {
          animation-delay: 0.4s;
        }
      `}</style>
    </section>
  );
}