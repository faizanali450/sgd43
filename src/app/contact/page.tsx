"use client";
import Image from "next/image";
import React from "react";

const ContactPage = () => {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
      <div className="bg-white p-6 rounded-2xl shadow-xl max-w-3xl">
        <Image
          src="https://images.unsplash.com/photo-1551218808-94e220e084d2"
          alt="Contact Food Service"
          width={800}
          height={500}
          className="rounded-xl mb-6 mx-auto"
        />
        <h1 className="text-4xl font-bold mb-4 text-orange-600">Contact Us</h1>
        <p className="text-lg text-gray-700">
          Have a craving or a question? Reach out to us and we’ll serve you the best food experience.
        </p>
      </div>
    </section>
  );
};

export default ContactPage;
