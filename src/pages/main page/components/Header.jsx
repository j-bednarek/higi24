import React from 'react';
import { useNavigate } from "react-router-dom";
import { useWindowSize } from '../../../hooks/useWindowSize';
import video2 from '/videoplayback.webm';
import '../styles/header.css';

export default function Header() {
  const navigate = useNavigate();
  const { width, height } = useWindowSize();

  const showVideo = width >= 768 && height > 600;

  const showSidebar = width >= 768 && height > 600;

  return (
    <div className={`headerContainer ${!showVideo ? "bgHeader" : ""}`}>
      <div className="mainPage">

        {showVideo && (
          <video
            className="mainBackground"
            src={video2}
            autoPlay
            loop
            muted
            playsInline
          />
        )}

        <div className="mainTop">
          <h1>Podnosimy Higienę, Wspieramy Twój Biznes.</h1>
          <h2>Twój partner w profesjonalnych rozwiązaniach higienicznych i czyszczących dla firm.</h2>

          <button
            className='prodBtn'
            onClick={() => navigate('/products')}
          >
            Nasze produkty
          </button>

          {showSidebar && (
            <div className="icons">
              <i className="fa-brands icon fa-instagram"></i>
              <i className="fa-brands icon fa-facebook"></i>
              <i className="fa-regular icon fa-lightbulb"></i>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
