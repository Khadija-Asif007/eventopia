"use client";
import Image from "next/image";
import React from "react";

const Home: React.FC = () => {
  return (
    <section className="relative w-full h-[500px]">
      <Image
        src="/home.jpg"
        alt="Event banner"
        fill
        className="object-cover"
      />
      <div className="absolute inset-0 bg-black/50 flex flex-col justify-center items-center text-center text-white">
        <h2 className="text-5xl font-bold mb-4">Welcome to Eventopia</h2>
        <p className="max-w-2xl text-lg mb-6">
          Discover exciting events, workshops, and conferences happening near you.  
          Join us to create unforgettable experiences.
        </p>
        <a
          href="/events"
          className="bg-purple-600 px-6 py-3 rounded-lg font-semibold hover:bg-purple-700 transition"
        >
          Explore Events
        </a>
      </div>
    </section>
  );
};

export default Home;
