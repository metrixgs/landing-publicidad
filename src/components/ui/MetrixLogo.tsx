import React from 'react';

interface MetrixLogoProps {
  onClick?: () => void;
}

export const MetrixLogo: React.FC<MetrixLogoProps> = ({ onClick }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-2 text-left focus:outline-none group"
      aria-label="METRIX Inicio"
    >
      <span className="inline-flex h-6 w-6 items-center justify-center rounded-[6px] bg-[#0B130B] transition-transform duration-150 group-hover:scale-105">
        <svg
          width="14"
          height="14"
          viewBox="0 0 16 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M2.5 13V3H4.9L8 8.2L11.1 3H13.5V13H11.4V6.7L8.7 11.2H7.3L4.6 6.7V13H2.5Z"
            fill="#82CC1E"
          />
        </svg>
      </span>
      <span className="text-[15px] font-extrabold tracking-[0.04em] text-[#0C130C]">
        METRIX
      </span>
    </button>
  );
};
