import React from 'react';

export default function Hero() {
  return (
    <section className="relative bg-white pt-16 pb-12 md:pt-24 md:pb-20 px-4 text-center border-b border-gray-50">
      <div className="max-w-3xl mx-auto space-y-4">
        <span className="inline-block text-xs font-bold tracking-[0.2em] text-gray-400 uppercase mb-2">
          New Arrivals
        </span>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-black leading-tight">
          Celebrity Collection
        </h1>
        <p className="text-gray-500 text-sm md:text-base leading-relaxed max-w-lg mx-auto pt-4 font-light">
          Curated styles from the red carpet, designed for the modern muse. 
          Discover elegance that transcends time.
        </p>
      </div>
    </section>
  );
}