import React, { useState } from "react";

interface CarouselProps {
  children: React.ReactNode;
}

const Carousel = ({ children }: CarouselProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const slides = React.Children.toArray(children);
  if (slides.length === 0) {
  return null;
}

  const nextSlide = () => {
    setCurrentIndex((prev) =>
      prev === slides.length - 1 ? 0 : prev + 1
    );
  };

  const previousSlide = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? slides.length - 1 : prev - 1
    );
  };

  return (
    <div className="relative w-full overflow-hidden rounded-lg">
      <div>
        {slides[currentIndex]}
      </div>

     <button
      onClick={previousSlide}
     aria-label="Previous slide"
     className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/50 px-3 py-2 text-white"
    >
     ←
     </button>

    <button
    onClick={nextSlide}
    aria-label="Next slide"
    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/50 px-3 py-2 text-white"
      >
       →
     </button>

      <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-2">
        {slides.map((_, index) => (
          <button
  key={index}
  onClick={() => setCurrentIndex(index)}
  aria-label={`Go to slide ${index + 1}`}
  aria-current={index === currentIndex ? "true" : undefined}
  className={`h-2 w-2 rounded-full ${
    index === currentIndex
      ? "bg-white"
      : "bg-white/50"
  }`}
/>
        ))}
      </div>
    </div>
  );
};

export default Carousel;