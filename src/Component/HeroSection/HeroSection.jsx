import React, { useEffect, useState } from 'react';
import "./HeroSection.css"
import bg from "../../assets/bg.png"
import bg1 from "../../assets/bg1.avif"
import bg3 from "../../assets/bg3.jpg"
import bg4 from "../../assets/bg4.jpg"
const images = [bg, bg1, bg3,bg4];

const HeroSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % images.length);
    }, 3000); // Change every 3 seconds

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="slider">
      {images.map((img, index) => (
        <div
          key={index}
          className={`slide ${index === currentIndex ? 'active' : ''}`}
          style={{ backgroundImage: `url(${img})` }}
        />
      ))}
    </div>
  );
};

export default HeroSection;
