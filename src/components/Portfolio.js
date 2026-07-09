import React, { useState, useEffect, useCallback } from "react";
import "./Portfolio.css";

import christmas1 from "../images/christmas/christmas-1.jpeg";
import christmas2 from "../images/christmas/christmas-2.jpeg";
import christmas3 from "../images/christmas/christmas-3.jpeg";

import diwali1 from "../images/diwali/diwali-1.jpeg";

import flight1 from "../images/flight-ads/flight-1.jpeg";
import flight2 from "../images/flight-ads/flight-2.jpeg";
import flight3 from "../images/flight-ads/flight-3.jpeg";
import flight4 from "../images/flight-ads/flight-4.jpeg";
 
import crypto1 from "../images/crypto/crypto1.jpeg";
import crypto2 from "../images/crypto/crypto2.jpeg";
import crypto3 from "../images/crypto/crypto3.jpeg";
import crypto4 from "../images/crypto/crypto4.jpeg";
import crypto5 from "../images/crypto/crypto5.jpeg";

import newyear1 from "../images/newyear/newyear1.jpeg";
import newyear2 from "../images/newyear/newyear2.jpeg";
import newyear3 from "../images/newyear/newyear3.jpeg";
import newyear4 from "../images/newyear/newyear4.jpeg";
import newyear5 from "../images/newyear/newyear5.jpeg";  
const folders = [
  {
    id: "christmas",
    title: "Christmas Designs",
    category: "Greeting Design",
    cover: christmas1,
    images: [christmas1, christmas2, christmas3],
  },
  {
    id: "crypto",
    title: "Crypto Designs",
    category: "Crypto Design",
    cover: crypto1,
    images: [crypto1, crypto2, crypto3, crypto4, crypto5],
  },
    {
    id: "newyear",
    title: "New Year Designs",
    category: "New Year Design",
    cover: newyear1,
    images: [newyear1, newyear2, newyear3,newyear4,newyear5],
  },
  {
    id: "flight-ads",
    title: "Flight & Airline Ads",
    category: "Brand / Corporate Design",
    cover: flight1,
    images: [flight1, flight2, flight3, flight4],
  },
];

const webLinks = [
  { name: "Mobite", url: "https://mobite.in/" },
  { name: "Cerelia", url: "https://cerelia.org/" },
  { name: "Shri Foods", url: "https://www.shrifoodsindia.com/" },
  { name: "Cams", url: "https://hr.ecamsonline.com/" },
];

const Portfolio = () => {
  const [activeFolder, setActiveFolder] = useState(null);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);
  const closeFolder = useCallback(() => {
    setActiveFolder(null);
    setLightboxIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    if (!activeFolder) return;
    setLightboxIndex((i) => (i - 1 + activeFolder.images.length) % activeFolder.images.length);
  }, [activeFolder]);

  const showNext = useCallback(() => {
    if (!activeFolder) return;
    setLightboxIndex((i) => (i + 1) % activeFolder.images.length);
  }, [activeFolder]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  return (
    <section className="portfolio" id="portfolio">
      <div className="container">
        {!activeFolder && (
          <>
            <h2 className="section-title">My Portfolio</h2>

            <div className="portfolio-grid">
              {folders.map((folder) => (
                <div
                  className="portfolio-item"
                  key={folder.id}
                  onClick={() => setActiveFolder(folder)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => (e.key === "Enter" ? setActiveFolder(folder) : null)}
                >
                  <div className="portfolio-image">
                    <img
                      src={folder.cover}
                      alt={folder.title}
                      className="portfolio-cover-img"
                    />
                    <span className="portfolio-count-badge">
                      {folder.images.length} {folder.images.length === 1 ? "image" : "images"}
                    </span>
                    <div className="portfolio-overlay">
                      <h3>{folder.title}</h3>
                      <p>Click to view all designs</p>
                    </div>
                  </div>

                  <div className="portfolio-info">
                    <h3>{folder.title}</h3>
                    <span className="portfolio-category">{folder.category}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* ── Live Website Work ── */}
            <h2 className="section-title" style={{ marginTop: "3rem" }}>
              Website Designs I've Built
            </h2>

            <div className="portfolio-links-grid">
              {webLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="portfolio-link-card"
                >
                  <h3>{link.name}</h3>
                  <span className="portfolio-link-url">{link.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}</span>
                  <span className="portfolio-link-visit">Visit Site &rarr;</span>
                </a>
              ))}
            </div>
          </>
        )}

        {activeFolder && (
          <div className="folder-view">
            <div className="folder-header">
              <button className="back-button" onClick={closeFolder}>
                &larr; Back to Portfolio
              </button>
              <h2 className="section-title folder-title">{activeFolder.title}</h2>
              <span className="portfolio-category">{activeFolder.category}</span>
            </div>

            <div className="image-grid">
              {activeFolder.images.map((src, index) => (
                <div
                  className="image-grid-item"
                  key={src}
                  onClick={() => setLightboxIndex(index)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => (e.key === "Enter" ? setLightboxIndex(index) : null)}
                >
                  <img src={src} alt={`${activeFolder.title} ${index + 1}`} />
                </div>
              ))}
            </div>
          </div>
        )}

        {activeFolder && lightboxIndex !== null && (
          <div className="lightbox-overlay" onClick={closeLightbox}>
            <button
              className="lightbox-close"
              onClick={(e) => {
                e.stopPropagation();
                closeLightbox();
              }}
              aria-label="Close"
            >
              &times;
            </button>

            {activeFolder.images.length > 1 && (
              <button
                className="lightbox-nav lightbox-prev"
                onClick={(e) => {
                  e.stopPropagation();
                  showPrev();
                }}
                aria-label="Previous image"
              >
                &#10094;
              </button>
            )}

            <img
              className="lightbox-image"
              src={activeFolder.images[lightboxIndex]}
              alt={`${activeFolder.title} full view ${lightboxIndex + 1}`}
              onClick={(e) => e.stopPropagation()}
            />

            {activeFolder.images.length > 1 && (
              <button
                className="lightbox-nav lightbox-next"
                onClick={(e) => {
                  e.stopPropagation();
                  showNext();
                }}
                aria-label="Next image"
              >
                &#10095;
              </button>
            )}

            <span className="lightbox-counter">
              {lightboxIndex + 1} / {activeFolder.images.length}
            </span>
          </div>
        )}
      </div>
    </section>
  );
};

export default Portfolio;