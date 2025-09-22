"use client";
import Image from "next/image";
import React from "react";

const AboutPage = () => {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
      <div className="bg-white p-6 rounded-2xl shadow-xl max-w-3xl">
        <Image
          src="https://images.unsplash.com/photo-1504674900247-0877df9cc836"
          alt="About Food"
          width={800}
          height={500}
          className="rounded-xl mb-6 mx-auto"
        />
        <h1 className="text-4xl font-bold mb-4 text-orange-600">About Our Food</h1>
        <p className="text-lg text-gray-700">
          We bring you the best recipes, tasty cuisines, and healthy meal ideas to keep your lifestyle balanced and flavorful.
        </p>
      </div>
    </section>
  );
};

export default AboutPage;
