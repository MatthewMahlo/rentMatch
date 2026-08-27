"use client";

import SwipeCard from "@/app/components/tenants/SwipeCard";
import { useState } from "react";
import { MessageCircle } from "lucide-react";

const properties = [
  {
    id: 1,
    title: "Modern 2-Bed Apartment",
    location: "Pretoria East",
    price: 8500,
    bedrooms: 2,
    bathrooms: 1,
    matchScore: 92,
    parking: true,
    image:
    
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: 2,
    title: "Sunny Loft Apartment",
    location: "Menlyn",
    price: 7200,
    bedrooms: 1,
    bathrooms: 1,
    matchScore: 87,
    parking: true,
    image:
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688",
  },
  {
    id: 3,
    title: "Spacious Townhouse",
    location: "Faerie Glen",
    price: 11000,
    bedrooms: 3,
    bathrooms: 2,
    matchScore: 81,
    parking: true,
    image:
      "https://images.unsplash.com/photo-1560185008-b033106af5c3",
  },
];

export default function DiscoverPage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [likedProperties, setLikedProperties] = useState<number[]>([]);
  

  const currentProperty = properties[currentIndex];

  function nextProperty() {
    if (currentIndex < properties.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setCurrentIndex(properties.length);
    }
  }

  function handleLike() {
    setLikedProperties([...likedProperties, currentProperty.id]);
    nextProperty();
  }

  function handlePass() {
    nextProperty();
  }

  if (!currentProperty) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F8FAF8] px-6">
        <div className="text-center">
          <div className="text-5xl">🏠</div>

          <h1 className="mt-5 text-3xl font-bold text-[#10231A]">
            You&apos;re all caught up
          </h1>

          <p className="mt-3 text-gray-500">
            We&apos;ll show you more matching properties soon.
          </p>

          <p className="mt-6 text-sm font-semibold text-[#22A447]">
            {likedProperties.length} properties liked
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F8FAF8] text-[#10231A]">
      {/* Header */}
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <div className="text-2xl font-bold">
          Rent<span className="text-[#22A447]">Match</span>
        </div>

        <div className="flex items-center gap-4">
          <button className="rounded-full bg-white px-4 py-2 text-sm font-semibold shadow-sm">
            Filters
          </button>

          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#EAF6ED]">
            👤
          </div>
        </div>
      </header>

      {/* Page heading */}
      <section className="mx-auto max-w-6xl px-6 pt-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-semibold text-[#22A447]">
              DISCOVER
            </p>

            <h1 className="mt-2 text-4xl font-bold">
              Homes picked for you
            </h1>

            <p className="mt-2 text-gray-500">
              Pretoria • R5,000 – R12,000
            </p>
          </div>

          <p className="text-sm text-gray-400">
            {currentIndex + 1} of {properties.length}
          </p>
        </div>
      </section>

      {/* Property Card */}
<section className="mx-auto flex max-w-6xl justify-center px-6 py-10">
  <div className="relative h-[560px] w-full max-w-xl">
    {properties
      .slice(currentIndex, currentIndex + 3)
      .reverse()
      .map((property, index, visibleCards) => {
        const isTopCard = index === visibleCards.length - 1;

        const stackPosition =
          visibleCards.length - 1 - index;

        return (
         <div
  key={property.id}
  className={`absolute inset-0 ${
    isTopCard ? "pointer-events-auto" : "pointer-events-none"
  }`}
  style={{
    transform: `translateY(${stackPosition * 14}px) scale(${
      1 - stackPosition * 0.04
    })`,
    zIndex: 10 - stackPosition,
  }}
>
  <SwipeCard
    key={`${property.id}-${isTopCard ? "active" : "stacked"}`}
    title={property.title}
    location={property.location}
    price={property.price}
    matchScore={property.matchScore}
    image={property.image}
    bedrooms={property.bedrooms}
    bathrooms={property.bathrooms}
    parking={property.parking}
    onLike={isTopCard ? handleLike : () => {}}
    onPass={isTopCard ? handlePass : () => {}}
    isActive={isTopCard}
  />
</div>
        );
      })}
  </div>
</section>

{/* Floating WhatsApp Button */}
<button
  aria-label="Contact landlord"
  className="fixed bottom-6 right-6 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition hover:scale-110"
>
  <MessageCircle size={30} strokeWidth={2.5} />
</button>
    </main>
  );
}