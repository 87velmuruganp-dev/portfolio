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

const folders = [
  {
    id: "christmas",
    title: "Christmas Designs",
    category: "Greeting Design",
    cover: christmas1,
    images: [
      christmas1,
      christmas2,
      christmas3,
    ],
  },
  {
    id: "diwali",
    title: "Diwali Designs",
    category: "Festival Design",
    cover: diwali1,
    images: [
      diwali1,
    ],
  },
  {
    id: "flight-ads",
    title: "Flight & Airline Ads",
    category: "Brand / Corporate Design",
    cover: flight1,
    images: [
      flight1,
      flight2,
      flight3,
      flight4,
    ],
  },
];

const Portfolio = () => {
  return (
    <section className="portfolio" id="portfolio">
      <div className="container">
        <h2 className="section-title">My Portfolio</h2>
       
        <div className="portfolio-grid">
          {folders.map((folder) => (
            <div className="portfolio-item" key={folder.id}>
              <div className="portfolio-image">
                <img
                  src={folder.cover}
                  alt={folder.title}
                  className="portfolio-cover-img"
                />
              </div>

              <div className="portfolio-info">
                <h3>{folder.title}</h3>
                <span>{folder.category}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;