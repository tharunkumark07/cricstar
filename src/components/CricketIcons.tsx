import React from 'react';

interface IconProps {
  className?: string;
}

export function CricketBatIcon({ className = 'h-5 w-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M15.5 3.5L20.5 8.5L11.2 17.8C10.5 18.5 9.5 18.7 8.6 18.2L5.8 15.4C5.3 14.5 5.5 13.5 6.2 12.8L15.5 3.5Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M7.2 16.8L3.5 20.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M13 6L18 11" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function CricketBallIcon({ className = 'h-5 w-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M6.8 6.8C9.8 9.8 14.2 14.2 17.2 17.2"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeDasharray="2 2"
        strokeLinecap="round"
      />
      <path
        d="M8.5 5.2C11.5 8.2 15.8 12.5 18.8 15.5"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeDasharray="2 2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CricketStumpsIcon({ className = 'h-5 w-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M7 5V20M12 5V20M17 5V20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M6.2 4.5H11.2M12.8 4.5H17.8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function CricketHelmetIcon({ className = 'h-5 w-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M5 13C5 8.6 8.4 5 12.6 5C16.8 5 19.5 8.2 19.5 12.2V14H13.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M5 13C5 16.5 7.5 19 11 19H16.5L19 16.5H13.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M14.5 14V19" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function CricketGlovesIcon({ className = 'h-5 w-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M7 11V6.5C7 5.7 7.7 5 8.5 5C9.3 5 10 5.7 10 6.5V10M10 10V5.5C10 4.7 10.7 4 11.5 4C12.3 4 13 4.7 13 5.5V10M13 10V6.5C13 5.7 13.7 5 14.5 5C15.3 5 16 5.7 16 6.5V12.5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d="M7 11L5.2 13.5C4.8 14.1 5 15 5.6 15.4L8 17.5V20H16V12.5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CricketTrophyIcon({ className = 'h-5 w-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M7 4H17V9.5C17 12.3 14.8 14.5 12 14.5C9.2 14.5 7 12.3 7 9.5V4Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M7 6H4.5C4.5 9 5.5 10.5 7 11M17 6H19.5C19.5 9 18.5 10.5 17 11"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path d="M12 14.5V19M8.5 19.5H15.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function ScoreboardIcon({ className = 'h-5 w-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="3" y="5" width="18" height="12" rx="2" stroke="currentColor" strokeWidth="1.8" />
      <path d="M7 9.5H11M7 13H17M14 9.5H17M9 17V20M15 17V20" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function FloodlightsIcon({ className = 'h-5 w-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="4" y="4" width="16" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
      <path d="M8 7H8.01M12 7H12.01M16 7H16.01" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M12 10V20M8.5 20H15.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function UmpireSixIcon({ className = 'h-5 w-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="12" cy="8.5" r="2.2" stroke="currentColor" strokeWidth="1.7" />
      <path
        d="M7 4L9.5 10.5H14.5L17 4M10 10.5V20M14 10.5V20"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
