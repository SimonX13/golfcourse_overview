"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import holesData from "@/data/holes.json";

interface Hole {
  number: number;
  par: number;
  distance: {
    brown: number;
    green: number;
    white: number;
    yellow: number;
  };
  description_en: string;
  description_zh: string;
  image_url: string;
}

type TeeColor = "brown" | "green" | "white" | "yellow";

export default function Home() {
  const [selectedHole, setSelectedHole] = useState<Hole | null>(null);
  const [selectedTee, setSelectedTee] = useState<TeeColor>("brown");
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const openModal = (hole: Hole) => {
    setSelectedHole(hole);
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    setSelectedHole(null);
    document.body.style.overflow = "auto";
  };

  const activeHoles = holesData as unknown as Hole[];

  // Calculate totals based on selected tee
  const totalPar = activeHoles.reduce((acc, hole) => acc + hole.par, 0);
  const totalDistance = activeHoles.reduce((acc, hole) => acc + hole.distance[selectedTee], 0);

  if (!isMounted) return null;

  return (
    <>
      <header>
        <div className="container">
          <div className="header-content">
            <div className="logo">
              <h1>Torrey Pines</h1>
              <span className="subtitle">South Course Hole Guide</span>
            </div>
            <div className="header-controls">
              <div className={`tee-selector tee-theme-${selectedTee}`}>
                <label htmlFor="tee-select">Tee Selection</label>
                <select
                  id="tee-select"
                  value={selectedTee}
                  onChange={(e) => setSelectedTee(e.target.value as TeeColor)}
                  className="tee-dropdown"
                >
                  <option value="brown">Brown Tees</option>
                  <option value="green">Green Tees</option>
                  <option value="white">White Tees</option>
                  <option value="yellow">Yellow Tees</option>
                </select>
              </div>
              <div className="course-info">
                <div className="info-pill">Par {totalPar}</div>
                <div className={`info-pill yardage-badge-${selectedTee}`}>{totalDistance.toLocaleString()} Yards</div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <section className="video-section">
        <div className="container">
          <a
            href="https://www.youtube.com/watch?v=KxJ-RpF8yU0"
            target="_blank"
            rel="noopener noreferrer"
            className="video-link-card"
            style={{ backgroundImage: 'url(/cover_video.png)' }}
          >
            <div className="video-content-pill">
              <span className="play-icon">▶</span>
              <span className="video-text">Watch Course Overview Video</span>
            </div>
          </a>
        </div>
      </section>

      <main>
        <div className="container">
          <div className="hole-grid">
            {activeHoles.map((hole: Hole) => (
              <div
                key={hole.number}
                className="hole-card"
                onClick={() => openModal(hole)}
              >
                <div className="card-image-wrapper">
                  <img
                    src={hole.image_url}
                    alt={`Hole ${hole.number} Layout`}
                    loading="lazy"
                  />
                </div>
                <div className="card-content">
                  <div className="card-header">
                    <span className="hole-label">Hole</span>
                    <h2>{hole.number}</h2>
                  </div>
                  <div className="card-stats">
                    <span>
                      PAR <b>{hole.par}</b>
                    </span>
                    <span>
                      {hole.distance[selectedTee]} <b>YDS</b>
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Modal Overlay */}
      <div
        className={`modal-overlay ${selectedHole ? "active" : ""}`}
        onClick={(e) => e.target === e.currentTarget && closeModal()}
      >
        {selectedHole && (
          <div className="hole-modal">
            <button
              className="close-btn"
              onClick={closeModal}
              aria-label="Close Modal"
            >
              &times;
            </button>
            <div className="modal-content">
              <div className="modal-content-inner">
                <div className="modal-image">
                  <img
                    src={selectedHole.image_url}
                    alt={`Hole ${selectedHole.number} Layout`}
                  />
                </div>
                <div className="modal-info">
                  <h2>Hole {selectedHole.number}</h2>

                  <div className="modal-stats-grid">
                    <div className="stat-row par-row">
                      <span className="label">Par</span>
                      <span className="value">{selectedHole.par}</span>
                    </div>
                    <div className="tee-distances">
                      <div className="tee-item brown">
                        <span className="tee-dot"></span>
                        <span className="tee-name">Brown</span>
                        <span className="tee-dist">{selectedHole.distance.brown} YDS</span>
                      </div>
                      <div className="tee-item green">
                        <span className="tee-dot"></span>
                        <span className="tee-name">Green</span>
                        <span className="tee-dist">{selectedHole.distance.green} YDS</span>
                      </div>
                      <div className="tee-item white">
                        <span className="tee-dot"></span>
                        <span className="tee-name">White</span>
                        <span className="tee-dist">{selectedHole.distance.white} YDS</span>
                      </div>
                      <div className="tee-item yellow">
                        <span className="tee-dot"></span>
                        <span className="tee-name">Yellow</span>
                        <span className="tee-dist">{selectedHole.distance.yellow} YDS</span>
                      </div>
                    </div>
                  </div>

                  <div className="description-section">
                    <h3>Pro Tip</h3>
                    <p className="pro-tip">{selectedHole.description_en}</p>
                  </div>

                  <div className="description-section">
                    <h3>球场支招 (Chinese)</h3>
                    <p className="pro-tip-zh">{selectedHole.description_zh}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <footer>
        <div className="container">
          <p>
            &copy; 2024 Torrey Pines South Course Guide. Inspired by the
            legendary Farmers Insurance Open venue.
          </p>
        </div>
      </footer>
    </>
  );
}
