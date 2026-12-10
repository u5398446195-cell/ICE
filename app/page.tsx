"use client";
import { useState } from "react";
import ImageExtractor from "./image_extractor.jsx"
import ImageInfo from "./image_info.jsx"
export default function Home() {

const [image, setImage] = useState(null);
 const [colors, setColors] = useState([]);
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2 bg-neutral-700">
      <img src="/ICE logo.png" alt="Logo" className="w-12 h-12 absolute top-4 left-4 fixed" />
      <h1 className="text-3xl font-bold">Image Color Extractor </h1>

        <ImageExtractor image={image} setImage={setImage} setColors={setColors} />
        <ImageInfo image={image} colors={colors} />

    </div>
  );
}
