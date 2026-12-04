import React from 'react';

interface BrandLogoProps {
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ className = 'w-8 h-8' }) => {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="10" className="fill-blue-700 dark:fill-blue-600" />
      <path
        d="M12.5 24.5C12.5 26.9853 14.5147 29 17 29H23C25.4853 29 27.5 26.9853 27.5 24.5C27.5 22.0147 25.4853 20 23 20H17C14.5147 20 12.5 17.9853 12.5 15.5C12.5 13.0147 14.5147 11 17 11H24.5"
        stroke="white"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M23.5 11L27.5 11L27.5 15"
        stroke="#F59E0B"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="27.5" cy="11" r="1.5" className="fill-amber-400" />
    </svg>
  );
};
