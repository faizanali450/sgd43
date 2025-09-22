"use client";
import Image from "next/image";


const HomePage = () => {
  return (
    <main className="relative min-h-screen flex flex-col items-center justify-between text-center overflow-hidden">
      
      <img
        src="pizza.jpg"
        alt="Delicious Food"
        
        className=" h-110 w-Full"
      />

      
      <div className="absolute inset-0 bg-black/40 -z-10"></div>

      
      <h1 className="text-5xl font-extrabold text-white drop-shadow-lg mb-4">
        Taste The Best Food
      </h1>
      <p className="text-lg text-gray-200 max-w-xl mb-6">
        Explore delicious meals, healthy recipes, and food inspiration just for you.
      </p>
      <button className="px-6 py-3 bg-white text-orange-600 font-semibold rounded-full shadow hover:bg-gray-200 transition">
        Order Now
      </button>
    </main>
  );
};

export default HomePage;
