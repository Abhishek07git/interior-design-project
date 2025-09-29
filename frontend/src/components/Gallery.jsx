import React, { useEffect, useState } from "react";
import API from "../api";

const Gallery = () => {
  const [designs, setDesigns] = useState([]);

  useEffect(() => {
    API.get("/designs")
      .then((res) => setDesigns(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="container mx-auto py-10">
      <h2 className="text-3xl font-bold mb-8 text-center">Design Gallery</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {designs.map((d) => (
          <div key={d._id} className="shadow-lg rounded overflow-hidden">
            <img src={d.imageUrl} alt={d.title} className="w-full h-64 object-cover" />
            <div className="p-4">
              <h3 className="text-xl font-semibold">{d.title}</h3>
              <p className="text-gray-600">{d.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Gallery;
