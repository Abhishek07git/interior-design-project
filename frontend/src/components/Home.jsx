import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div>
      <section className="bg-gray-100 py-20 text-center">
        <h1 className="text-4xl font-bold mb-4">Welcome to Interior Design</h1>
        <p className="text-lg mb-6">
          Explore modern and stylish interiors tailored for your lifestyle.
        </p>
        <Link to="/gallery" className="bg-indigo-600 text-white px-6 py-2 rounded">
          View Gallery
        </Link>
      </section>

      <section className="py-16 container mx-auto">
        <h2 className="text-2xl font-bold text-center mb-10">About Us</h2>
        <p className="text-center max-w-2xl mx-auto text-gray-700">
          We specialize in creating stunning interior designs for homes and offices. 
          Our expert designers bring creativity and innovation to every project.
        </p>
      </section>
    </div>
  );
};

export default Home;
