'use client';
import { useState, useEffect } from 'react';

export default function Lightbox() {
  const [selectedImg, setSelectedImg] = useState(null);

  useEffect(() => {
    const handleImageClick = (e) => {
      if (e.target.tagName === 'IMG' && 
         (e.target.closest('.gallery-track') || e.target.closest('.artist-photo') || e.target.closest('.hero-media'))) {
        setSelectedImg(e.target.src);
      }
    };

    document.addEventListener('click', handleImageClick);
    return () => document.removeEventListener('click', handleImageClick);
  }, []);

  if (!selectedImg) return null;

  return (
    <div className="lightbox open" onClick={() => setSelectedImg(null)}>
      <img src={selectedImg} alt="Просмотр" onClick={(e) => e.stopPropagation()} />
    </div>
  );
}