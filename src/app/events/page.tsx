"use client";
import Image from "next/image";
import React from "react";

const Events: React.FC = () => {
  return (
    <section className="max-w-6xl mx-auto px-6 py-12">
      <h2 className="text-3xl font-bold text-purple-700 mb-8 text-center">Upcoming Events</h2>
      <div className="grid md:grid-cols-2 gap-8">
        {/* Event 1 */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <Image src="/event1.jpg" alt="Tech Conference" width={600} height={300} className="object-cover" />
          <div className="p-6">
            <h3 className="text-xl font-bold mb-2">Tech Innovators Conference 2025</h3>
            <p className="text-gray-700 mb-4">
              A gathering of tech leaders, startups, and innovators. Learn about the future of AI, Web, and Cloud.
            </p>
            <button className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700">
              Register Now
            </button>
          </div>
        </div>

        {/* Event 2 */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <Image src="/event2.jpg" alt="Music Festival" width={600} height={300} className="object-cover" />
          <div className="p-6">
            <h3 className="text-xl font-bold mb-2">Summer Music Festival</h3>
            <p className="text-gray-700 mb-4">
              Enjoy live performances from top artists in an electrifying atmosphere. Food, fun, and music all day!
            </p>
            <button className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700">
              Buy Ticket
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Events;
