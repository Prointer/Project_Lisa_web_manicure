import React from 'react'

interface CardProps {
  picture: React.ReactNode;
  icon: React.ReactNode;
  name: string;
  linkBks: string;
  linkInst: string;
}

const ArtistCard: React.FC<CardProps> = ({
  picture,
  icon,
  name,
  linkInst,
  linkBks,
}) => {
  return (
    <div className="artist-card">
      {picture}
      <h3>{name}</h3>

      <a
        href={linkBks}
        target="_blank"
        rel="noopener noreferrer"
        className="book-btn"
        aria-label={`Zapisz się: ${name}`}
      >
        Zapisz się
      </a>

      <a
        href={linkInst}
        target="_blank"
        rel="noopener noreferrer"
        className="instagram-icon"
        aria-label="Instagram LA Studio Nails"
      >
        {icon}
      </a>
    </div>
  );
};

export default ArtistCard;