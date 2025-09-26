"use client";
import Image from "next/image";
import React from "react";

const About: React.FC = () => {
  return (
    <section className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-10 items-center">
      <div>
        <Image
          src="/about.jpg"
          alt="Organizing team"
          width={500}
          height={400}
          className="rounded-xl shadow-md"
        />
      </div>
      <div>
        <h2 className="text-3xl font-bold mb-4 text-purple-700">About Us</h2>
        <p className="text-lg text-gray-700 mb-4">
          Eventopia is dedicated to bringing people together through unique and
          memorable events. From conferences to festivals, we make sure every
          detail is perfectly managed.
        </p>
        <p className="text-lg text-gray-700">
          Our team of professionals ensures that every event leaves a lasting
          impression, creating moments you’ll cherish forever.
        </p>
      </div>
    </section>
  );
};

export default About;
