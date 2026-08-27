"use client";
"use client";

import Image from "next/image";

import {
  animate,
  motion,
  useMotionValue,
  useTransform,
} from "motion/react";

type SwipeCardProps = {
  title: string;
  location: string;
  price: number;
  matchScore: number;
  image: string;
  bedrooms: number;
  bathrooms: number;
  parking: boolean;
  onLike: () => void;
  onPass: () => void;
  isActive?: boolean;
};

export default function SwipeCard({
  title,
  location,
  price,
  matchScore,
  image,
  bedrooms,
  bathrooms,
  parking,
  onLike,
  onPass,
  isActive = true,
}: SwipeCardProps) {
  const x = useMotionValue(0);

  const rotate = useTransform(x, [-200, 200], [-15, 15]);
  const likeOpacity = useTransform(x, [50, 150], [0, 1]);
  const passOpacity = useTransform(x, [-150, -50], [1, 0]);

async function handleDragEnd() {
  const position = x.get();

  // LIKE ❤️
  if (position > 120) {
    await animate(x, 1000, {
      duration: 0.35,
    }).finished;

    onLike();
    return;
  }

  // PASS ❌
  if (position < -120) {
    await animate(x, -1000, {
      duration: 0.35,
    }).finished;

    onPass();
  }
}

  return (
    <motion.div
      drag={isActive ? "x" : false}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.9}
      onDragEnd={handleDragEnd}
      style={{ x, rotate }}
      className="relative w-full max-w-xl cursor-grab overflow-hidden rounded-[2rem] bg-white shadow-xl active:cursor-grabbing"
    >
<div className="relative h-[420px] overflow-hidden">
  <Image
    src={image}
    alt={title}
    fill
    sizes="(max-width: 768px) 100vw, 576px"
    className="object-cover"
    priority
  />

  <div className="absolute left-5 top-5 z-10 rounded-full bg-white px-4 py-2 text-sm font-bold text-[#22A447] shadow">
    ❤️ {matchScore}% Match
  </div>

  <motion.div
    style={{ opacity: likeOpacity }}
    className="absolute right-6 top-24 z-10 rotate-12 rounded-xl border-4 border-green-500 bg-white/80 px-5 py-2 text-3xl font-black text-green-500"
  >
    LIKE
  </motion.div>

  <motion.div
    style={{ opacity: passOpacity }}
    className="absolute left-6 top-24 z-10 -rotate-12 rounded-xl border-4 border-red-500 bg-white/80 px-5 py-2 text-3xl font-black text-red-500"
  >
    PASS
  </motion.div>
</div>
      <div className="p-5">
        
        <h2 className="text-2xl font-bold">{title}</h2>

        <p className="mt-1 text-gray-500">📍 {location}</p>

        <p className="mt-5 text-2xl font-bold text-[#22A447]">
          R{price.toLocaleString()}
          <span className="text-sm font-normal text-gray-400">
            {" "}
            / month
          </span>
        </p>
        <div className="mt-5 flex flex-wrap gap-3 text-sm text-gray-600">
  <span className="rounded-full bg-[#F8FAF8] px-4 py-2">
    🛏 {bedrooms} Beds
  </span>

  <span className="rounded-full bg-[#F8FAF8] px-4 py-2">
    🚿 {bathrooms} Bath
  </span>

  {parking && (
    <span className="rounded-full bg-[#F8FAF8] px-4 py-2">
      🚗 Parking
    </span>
  )}
</div>


        
      </div>
    </motion.div>
  );
}