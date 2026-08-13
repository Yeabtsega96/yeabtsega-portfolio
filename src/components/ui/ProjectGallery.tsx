"use client";


import Card from "../ui/Card";
import Image from "next/image";


type ProjectGalleryProps = {
  images: string[];
};

export default function ProjectGallery({ images }: ProjectGalleryProps) {
  return (
    <div className="overflow-x-auto scrollbar-hide">
      <div className="flex gap-6 snap-x snap-mandatory py-6">
        {images.map((image, index) => (
          <Card key={image} 
            className="
              relative
              min-w-[90%] md:min-w-[calc(50%-12px)]
              aspect-video
              overflow-hidden
              rounded-2xl
              bg-gray-100
              snap-start
            "
          >
            <Image 
              src={image} 
              alt={`Project screenshot ${index + 1}`} 
              fill
              className="object-cover"
              sizes="(max-width: 768px) 90vw, 50vw" 
            />
          </Card>
        ))}
      </div>
    </div>
  );
}
