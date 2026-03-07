"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  Fish,
  Apple,
  Beef,
  Wheat,
  Milk,
  Coffee,
  Home,
  Candy,
  ArrowRight,
  Grid
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Category } from "@/types";


const categories: Category[] = [
  {
    id: 1,
    name: "Fish & Seafood",
    slug: "fish-seafood",
    icon: Fish,
    image: "https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?q=80&w=1974&auto=format&fit=crop",
    color: "from-blue-500 to-cyan-500",
    bgColor: "bg-blue-50",
    textColor: "text-blue-600",
    itemCount: 128
  },
  {
    id: 2,
    name: "Vegetables",
    slug: "vegetables",
    icon: Apple,
    image: "https://images.unsplash.com/photo-1566385101042-1a0aa0c1268c?q=80&w=1932&auto=format&fit=crop",
    color: "from-green-500 to-emerald-500",
    bgColor: "bg-green-50",
    textColor: "text-green-600",
    itemCount: 156
  },
  {
    id: 3,
    name: "Meat & Poultry",
    slug: "meat-poultry",
    icon: Beef,
    image: "https://images.unsplash.com/photo-1602470520998-f4a52199a3d6?q=80&w=1974&auto=format&fit=crop",
    color: "from-red-500 to-rose-500",
    bgColor: "bg-red-50",
    textColor: "text-red-600",
    itemCount: 89
  },
  {
    id: 4,
    name: "Rice & Grains",
    slug: "rice-grains",
    icon: Wheat,
    image: "https://images.unsplash.com/photo-1586201375761-288650016d3e?q=80&w=2070&auto=format&fit=crop",
    color: "from-amber-500 to-yellow-500",
    bgColor: "bg-amber-50",
    textColor: "text-amber-600",
    itemCount: 67
  },
  {
    id: 5,
    name: "Dairy & Eggs",
    slug: "dairy-eggs",
    icon: Milk,
    image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?q=80&w=1974&auto=format&fit=crop",
    color: "from-purple-500 to-violet-500",
    bgColor: "bg-purple-50",
    textColor: "text-purple-600",
    itemCount: 92
  },
  {
    id: 6,
    name: "Beverages",
    slug: "beverages",
    icon: Coffee,
    image: "https://images.unsplash.com/photo-1543253687-c931c8e01820?q=80&w=1974&auto=format&fit=crop",
    color: "from-orange-500 to-amber-500",
    bgColor: "bg-orange-50",
    textColor: "text-orange-600",
    itemCount: 145
  },
  {
    id: 7,
    name: "Household",
    slug: "household",
    icon: Home,
    image: "https://images.unsplash.com/photo-1583947215259-38e31be8751f?q=80&w=2070&auto=format&fit=crop",
    color: "from-gray-500 to-slate-500",
    bgColor: "bg-gray-50",
    textColor: "text-gray-600",
    itemCount: 78
  },
  {
    id: 8,
    name: "Snacks & Sweets",
    slug: "snacks-sweets",
    icon: Candy,
    image: "https://images.unsplash.com/photo-1581798459219-318e76aecc7b?q=80&w=1974&auto=format&fit=crop",
    color: "from-pink-500 to-rose-500",
    bgColor: "bg-pink-50",
    textColor: "text-pink-600",
    itemCount: 203
  }
];

export function CategorySlider() {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [visibleCount, setVisibleCount] = useState<number>(6);
  const [isAutoPlaying, setIsAutoPlaying] = useState<boolean>(true);
  const sliderRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [startX, setStartX] = useState<number>(0);
  const [scrollLeft, setScrollLeft] = useState<number>(0);
  const autoPlayRef = useRef<NodeJS.Timeout | null>(null);

  // Update visible count based on screen size
  useEffect(() => {
    const handleResize = (): void => {
      if (window.innerWidth < 640) {
        setVisibleCount(2);
      } else if (window.innerWidth < 768) {
        setVisibleCount(3);
      } else if (window.innerWidth < 1024) {
        setVisibleCount(4);
      } else if (window.innerWidth < 1280) {
        setVisibleCount(5);
      } else {
        setVisibleCount(6);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const totalSlides: number = categories.length;
  const maxIndex: number = Math.max(0, totalSlides - visibleCount);

  // Auto-play functionality
  useEffect(() => {
    if (isAutoPlaying && maxIndex > 0) {
      autoPlayRef.current = setInterval(() => {
        setCurrentIndex((prev: number) => (prev >= maxIndex ? 0 : prev + 1));
      }, 4000);
    }
    return () => {
      if (autoPlayRef.current) {
        clearInterval(autoPlayRef.current);
      }
    };
  }, [isAutoPlaying, maxIndex]);

  const nextSlide = (): void => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev: number) => Math.min(prev + 1, maxIndex));
    // Resume auto-play after 5 seconds of inactivity
    setTimeout(() => setIsAutoPlaying(true), 5000);
  };

  const prevSlide = (): void => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev: number) => Math.max(prev - 1, 0));
    setTimeout(() => setIsAutoPlaying(true), 5000);
  };

  // Mouse drag handlers
  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>): void => {
    if (!sliderRef.current) return;
    setIsDragging(true);
    setIsAutoPlaying(false);
    setStartX(e.pageX - sliderRef.current.offsetLeft);
    setScrollLeft(sliderRef.current.scrollLeft);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>): void => {
    if (!isDragging || !sliderRef.current) return;
    e.preventDefault();
    const x: number = e.pageX - sliderRef.current.offsetLeft;
    const walk: number = (x - startX) * 2;
    sliderRef.current.scrollLeft = scrollLeft - walk;
  };

  const handleMouseUp = (): void => {
    setIsDragging(false);
    setTimeout(() => setIsAutoPlaying(true), 5000);
  };

  // Progress dots
  const goToSlide = (index: number): void => {
    setIsAutoPlaying(false);
    setCurrentIndex(index);
    setTimeout(() => setIsAutoPlaying(true), 5000);
  };

  return (
    <section className="py-8 bg-linear-to-b from-white to-gray-50/50">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Section Header - Centered */}
        <div className="flex justify-between   mb-8 md:mb-10">

          <div>
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-1.5 rounded-full">
              <Grid className="w-4 h-4" />
              <span className="text-xs md:text-sm font-semibold uppercase tracking-wider">
                Shop by Category
              </span>
            </div>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mt-2">
              Browse Our <span className="text-primary">Categories</span>
            </h2>
            <p className="text-sm md:text-base text-gray-600 mt-2 max-w-2xl mx-auto">
              Explore thousands of products across various categories, from fresh produce to household essentials
            </p>
          </div>

          <div className="flex justify-center mt-8 md:mt-10">
            <Link href="/categories">
              <Button
                variant="outline"
                className="group border-2 border-primary/30 hover:border-primary text-primary hover:bg-primary hover:text-white px-5 md:px-6 py-2 md:py-2.5 rounded-full text-sm md:text-base font-semibold transition-all duration-300 hover:scale-105"
              >
                <Grid className="w-4 h-4 mr-2 group-hover:rotate-90 transition-transform duration-300" />
                Show All Categories
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>


        </div>



        {/* Categories Slider */}
        <div className="relative">
          {/* Gradient Overlays */}
          <div className="absolute left-0 top-0 bottom-0 w-8 md:w-12 bg-linear-to-r from-white to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-8 md:w-12 bg-linear-to-l from-white to-transparent z-10 pointer-events-none" />

          {/* Slider Container */}
          <div
            ref={sliderRef}
            className={cn(
              "overflow-hidden cursor-grab select-none",
              isDragging && "cursor-grabbing"
            )}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
          >
            <div
              className="flex transition-transform duration-500 ease-out gap-3 md:gap-4"
              style={{ transform: `translateX(-${currentIndex * (100 / visibleCount)}%)` }}
            >
              {categories.map((category: Category) => {
                const Icon = category.icon;
                return (
                  <Link
                    key={category.id}
                    href={`/categories/${category.slug}`}
                    className="group shrink-0"
                    style={{ width: `calc(${100 / visibleCount}% - ${(visibleCount - 1) * 0.75 / visibleCount}rem)` }}
                  >
                    <div className="relative bg-white rounded-xl md:rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-primary">
                      {/* Image Container - Smaller height */}
                      <div className="relative h-24 sm:h-28 md:h-32 lg:h-36 overflow-hidden">
                        <div className={cn(
                          "absolute inset-0 bg-linear-to-t",
                          // category.color,
                          "opacity-60 group-hover:opacity-70 transition-opacity z-10"
                        )} />
                        <Image
                          src={category.image}
                          alt={category.name}
                          fill
                          sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, 20vw"
                          className="object-cover group-hover:scale-110 transition-transform duration-500"
                        />

                        {/* Icon Overlay - Smaller */}
                        <div className="absolute top-2 right-2 md:top-3 md:right-3 z-20">
                          <div className={cn(
                            "w-7 h-7 md:w-8 md:h-8 rounded-lg bg-white",
                            // category.bgColor,
                            "flex items-center justify-center",
                            "shadow-md transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300"
                          )}>
                            <Icon className={cn("w-5 h-5 text-primary",
                              //  category.textColor
                            )} />
                          </div>
                        </div>

                        {/* Item Count Badge */}
                        <div className="absolute bottom-2 left-2 z-20">
                          <span className="bg-black/50 backdrop-blur-sm text-white text-[10px] md:text-xs px-2 py-0.5 rounded-full">
                            {category.itemCount}+
                          </span>
                        </div>
                      </div>

                      {/* Content - More compact */}
                      <div className="p-2 md:p-3">
                        <h3 className="font-semibold text-gray-900 text-xs sm:text-sm md:text-base mb-0.5 group-hover:text-primary transition-colors line-clamp-1">
                          {category.name}
                        </h3>

                        {/* Shop Now Link - Appears on hover */}
                        <div className="flex items-center text-primary text-[10px] md:text-xs font-medium">
                          Shop Now
                          <ArrowRight className="w-2.5 h-2.5 md:w-3 md:h-3 ml-0.5" />
                        </div>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Navigation Buttons - Smaller and positioned at center */}
          <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 flex items-center justify-between pointer-events-none z-20">
            <Button
              variant="outline"
              size="icon"
              onClick={prevSlide}
              disabled={currentIndex === 0}
              className={cn(
                "pointer-events-auto w-8 h-8 md:w-10 md:h-10 rounded-full border-2 bg-white/90 backdrop-blur-sm shadow-lg transition-all duration-300 -ml-3 md:-ml-4",
                currentIndex === 0
                  ? "border-gray-200 text-gray-400 cursor-not-allowed opacity-50"
                  : "border-primary text-primary hover:bg-primary hover:text-white hover:scale-110"
              )}
            >
              <ChevronLeft className="w-4 h-4 md:w-5 md:h-5" />
            </Button>

            <Button
              variant="outline"
              size="icon"
              onClick={nextSlide}
              disabled={currentIndex === maxIndex}
              className={cn(
                "pointer-events-auto w-8 h-8 md:w-10 md:h-10 rounded-full border-2 bg-white/90 backdrop-blur-sm shadow-lg transition-all duration-300 -mr-3 md:-mr-4",
                currentIndex === maxIndex
                  ? "border-gray-200 text-gray-400 cursor-not-allowed opacity-50"
                  : "border-primary text-primary hover:bg-primary hover:text-white hover:scale-110"
              )}
            >
              <ChevronRight className="w-4 h-4 md:w-5 md:h-5" />
            </Button>
          </div>

          {/* Progress Dots */}
          {maxIndex > 0 && (
            <div className="flex items-center justify-center gap-1.5 mt-4">
              {Array.from({ length: maxIndex + 1 }).map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={cn(
                    "transition-all duration-300 rounded-full",
                    index === currentIndex
                      ? "w-6 h-1.5 bg-primary"
                      : "w-1.5 h-1.5 bg-gray-300 hover:bg-gray-400"
                  )}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          )}
        </div>

        {/* Show All Categories Button - Below Navigation */}
        {/* <div className="flex justify-center mt-8 md:mt-10">
          <Link href="/categories">
            <Button
              variant="outline"
              className="group border-2 border-primary/30 hover:border-primary text-primary hover:bg-primary hover:text-white px-5 md:px-6 py-2 md:py-2.5 rounded-full text-sm md:text-base font-semibold transition-all duration-300 hover:scale-105"
            >
              <Grid className="w-4 h-4 mr-2 group-hover:rotate-90 transition-transform duration-300" />
              Show All Categories
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div> */}
      </div>
    </section>
  );
}