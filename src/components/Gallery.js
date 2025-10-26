import React, { useState } from "react";
import "./Gallery.css";

const Gallery = () => {
  const [images, setImages] = useState([
    "https://picsum.photos/200/200?random=1",
    "https://picsum.photos/200/200?random=2", 
    "https://picsum.photos/200/200?random=3",
  ]);
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleAddImage = (event) => {
    const file = event.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setImages(prev => [...prev, imageUrl]);
    }
  };

  const nextImage = () => {
    if (currentIndex < images.length - 3) {
      setCurrentIndex(prev => prev + 1);
    }
  };

  const prevImage = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  };

  const visibleImages = images.slice(currentIndex, currentIndex + 3);

  return (
    <div className="gallery-widget">
      <div className="gallery-header">
        <div className="gallery-title">
          <span className="question-mark">?</span>
          <h3>Gallery</h3>
        </div>
        <div className="gallery-controls">
          
          <label className="add-image-button">
            + ADD IMAGE
            <input
              type="file"
              accept="image/*"
              onChange={handleAddImage}
              hidden
            />
          </label>
          <button 
            className="nav-button prev-button" 
            onClick={prevImage}
            disabled={currentIndex === 0}
          >
            ‹
          </button>
          <button 
            className="nav-button next-button" 
            onClick={nextImage}
            disabled={currentIndex >= images.length - 3}
          >
            ›
          </button>
        </div>
      </div>
      
      <div className="gallery-carousel">
        <div className="carousel-track">
          {visibleImages.map((image, index) => (
            <div key={currentIndex + index} className="carousel-item">
              <img src={image} alt={`Gallery ${currentIndex + index + 1}`} />
            </div>
          ))}
          
          {/* Fill empty spaces if less than 3 images */}
          {visibleImages.length < 3 && 
            Array.from({ length: 3 - visibleImages.length }).map((_, index) => (
              <div key={`empty-${index}`} className="carousel-item empty">
                <div className="empty-slot"></div>
              </div>
            ))
          }
        </div>
      </div>
    </div>
  );
};

export default Gallery;