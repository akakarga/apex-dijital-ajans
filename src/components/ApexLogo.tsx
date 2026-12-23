import React from 'react';

interface ApexMarkProps {
  className?: string;
  color?: string;
  title?: string;
}

/**
 * Canonical V2 Apex 60-degree split-cut A monogram.
 * Flat vector geometry faithfully reproducing APEX_MARKA_KITI_V2.png (Tiles 01 & 02).
 * Zero 3D bevels, zero gradients, zero glow.
 */
export const ApexMark: React.FC<ApexMarkProps> = ({
  className = 'h-8 w-auto',
  color = '#D4A853',
  title = 'Apex Dijital Ajans',
}) => (
  <svg
    viewBox="0 0 120 104"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    role="img"
    aria-label={title}
  >
    <path
      d="M60 4L98.5 71C88.2 66.2 82.6 66.4 77.6 67.6L60 36.8L42.4 67.6C37.4 66.4 31.8 66.2 21.5 71L60 4Z"
      fill={color}
    />
    <path
      d="M19.3 74.9C32.4 70 46 72.1 58.6 78.2C47.8 83.2 38.8 89.8 32.8 98H6L19.3 74.9Z"
      fill={color}
    />
    <path
      d="M100.7 74.9L114 98H87.2C81.2 89.8 72.2 83.2 61.4 78.2C74 72.1 87.6 70 100.7 74.9Z"
      fill={color}
    />
  </svg>
);

export function ApexLockup() {
  return (
    <span className="wordmark" aria-hidden="true">
      <ApexMark className="wordmark-symbol" />
      <span className="wordmark-text">
        <span className="wordmark-name">
          <span>A</span><span>P</span><span>E</span><span>X</span>
        </span>
        <small className="wordmark-sub">DİJİTAL AJANS</small>
      </span>
    </span>
  );
}
