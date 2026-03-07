// frontend/src/components/products/product-card.jsx

"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, Eye, ShoppingCart } from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Product } from "@/types";
import Image from "next/image";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { addToCart } from "@/redux/slices/cartSlice";

// Custom Rate component since shadcn doesn't have one
const Rating = ({ value = 5, disabled = true }) => {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          className={cn(
            "w-4 h-4",
            star <= value ? "text-yellow-400 fill-yellow-400" : "text-gray-300 fill-gray-300"
          )}
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
        >
          <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
        </svg>
      ))}
    </div>
  );
};

const ProductCard = ({ product }) => {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  // Mock product data structure - adjust based on your actual product object
  const {
    _id,
    name,
    price,
    netWeight,
    image,
    discount = 2,
    rating = 5
  } = product;

const dispatch = useAppDispatch();


const handleAddToCart = (e) => {
  e.preventDefault();
  e.stopPropagation();
  dispatch(addToCart(product));
};


  // const cartItems = useAppSelector((state) => state.cart.items);

  // console.log("Cart Items:", cartItems);

  const handleWishlistToggle = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsWishlisted(!isWishlisted);
    // Add your wishlist logic here
    console.log(isWishlisted ? "Removed from wishlist" : "Added to wishlist:", product);
  };

  return (
    <Card className="group relative w-full h-full overflow-hidden border border-gray-200 transition-all duration-300 hover:shadow-xl"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Discount Badge */}
      {discount > 0 && (
        <Badge
          className="absolute top-4 left-4 z-10 bg-primary text-white px-3 py-1 rounded-full text-xs font-semibold"
        >
          {discount}% OFF
        </Badge>
      )}

      {/* Action Buttons */}
      <div className="absolute right-4 z-10 flex flex-col gap-2">
        <Link href={`/products/${_id}`}>
          <Button
            size="icon"
            variant="secondary"
            className="h-10 w-10 rounded-full bg-white/90 backdrop-blur-sm hover:bg-primary hover:text-white shadow-lg transition-all duration-300"
          >
            <Eye className="h-4 w-4" />
          </Button>
        </Link>

        <Button
          size="icon"
          variant="secondary"
          className={cn(
            "h-10 w-10 rounded-full bg-white/90 backdrop-blur-sm shadow-lg transition-all duration-300",
            isWishlisted ? "text-primary hover:bg-primary hover:text-white"
              : "hover:bg-primary hover:text-white"
          )}
          onClick={handleWishlistToggle}
        >
          {isWishlisted ? (
            <Heart className="h-4 w-4 fill-current" />
          ) : (
            <Heart className="h-4 w-4" />
          )}
        </Button>
      </div>

      {/* Product Image */}
      <Link href={`/product/${_id}`} className="block overflow-hidden bg-gray-50">
        <div className="relative h-48 w-full p-6 flex items-center justify-center">
          <Image
            width={100}
            height={100}
            quality={100}
            src={image || "https://via.placeholder.com/200"}
            alt={name}
            className={cn(
              "max-h-full max-w-full object-contain transition-transform duration-500",
              isHovered ? "scale-110" : "scale-100"
            )}
          />
        </div>
      </Link>

      <CardContent className="p-5">
        {/* Rating */}
        <div className="mb-3">
          <Rating value={rating} />
        </div>

        {/* Product Details */}
        <Link href={`/product/${_id}`} className="block group/title">
          <h3 className="font-semibold text-gray-900 text-base mb-2 line-clamp-1 group-hover/title:text-primary transition-colors">
            {name}
          </h3>
        </Link>

        <div className="space-y-1 text-sm text-gray-600 mb-4">
          {netWeight && (
            <p className="flex items-center gap-2">
              <span className="w-20 text-gray-500">Net Weight:</span>
              <span className="font-medium text-gray-900">{netWeight}</span>
            </p>
          )}
          <p className="flex items-center gap-2">
            <span className="w-20 text-gray-500">Price:</span>
            <span className="font-bold text-lg text-primary">${price}</span>
          </p>
        </div>

        {/* Add to Cart Button */}
        <Button
          onClick={handleAddToCart}
          className="w-full bg-primary hover:bg-primary/90 text-white font-semibold py-5 rounded-xl transition-all duration-300 group/btn"
        >
          <ShoppingCart className="w-4 h-4 mr-2 group-hover/btn:scale-110 transition-transform" />
          Add To Cart
        </Button>
      </CardContent>
    </Card>
  );
};

export default ProductCard;