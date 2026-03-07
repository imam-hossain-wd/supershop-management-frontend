import ProductCard from '@/components/shared/Card/ProductCard'
import React from 'react'

export default function page() {


    const products = [
        {
            _id: 1,
            name: "Royal Hygiene Musk Rose Comfort & Luxury Towel",
            netWeight: "1 Nos",
            price: 2.00,
            image: "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=2074",
            discount: 2,
            rating: 5
        },
        {
            _id: 2,
            name: "Royal Hygiene Musk Rose Comfort & Luxury Towel",
            netWeight: "1 Nos",
            price: 2.00,
            image: "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=2074",
            discount: 2,
            rating: 5
        },
        {
            _id: 3,
            name: "Royal Hygiene Musk Rose Comfort & Luxury Towel",
            netWeight: "1 Nos",
            price: 2.00,
            image: "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=2074",
            discount: 2,
            rating: 5
        },
        {
            _id: 4,
            name: "Royal Hygiene Musk Rose Comfort & Luxury Towel",
            netWeight: "1 Nos",
            price: 2.00,
            image: "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=2074",
            discount: 2,
            rating: 5
        }
    ];
    return (
        <div>
            <div className="max-w-7xl mx-auto px-4 py-10">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {products.map((product) => (
                        <ProductCard key={product._id} product={product} />
                    ))}
                </div>
            </div>
        </div>
    )
}
