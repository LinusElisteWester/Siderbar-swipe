"use client";
import { useState } from "react";

export default function App() {
  const [touchX, setTouchX] = useState(-240); // start hidden
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [sidebarWidth, setSidebarWidth] = useState(0);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    setTouchX(e.touches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    const newX = e.touches[0].clientX; // The current X position of the touch

    setTouchX(newX);
    setSidebarWidth(prev => Math.min(Math.max(prev + (newX - touchX), 0), 240)); // Ensures the width stays between 0px and 240px

  };

  const handleTouchEnd = () => {
    // Snap open or closed when lifting finger
    setSidebarWidth(sidebarWidth > 120 ? 240 : 0);

    setIsTransitioning(true);
    setTimeout(() => setIsTransitioning(false), 400); // match CSS transition duration
  };

  return (
    <div
      className="layout"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <nav
        className={`sidebar ${isTransitioning ? 'sidebar-transitioning' : ''}`}
        style={{ transform: `translateX(${sidebarWidth - 240}px)` }}
      >
        <ul>
          <li>Home</li>
          <li>Explore</li>
          <li>Users</li>
          <li>Sign Out</li>
        </ul>
      </nav>
      <div className="main-content">
        <h1 className="header">Swiping sidebar</h1>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Facilis soluta, rerum ab perferendis impedit dignissimos aliquid est odio iusto non hic cupiditate possimus vero maxime corporis beatae praesentium delectus. Recusandae.</p>
      </div>
    </div>
  );
}