import type { TechIconKey } from '../data/portfolio';

interface TechIconProps {
  iconKey: TechIconKey;
  color: string;
  className?: string;
}

export function TechIcon({ iconKey, color, className = 'w-6 h-6' }: TechIconProps) {
  switch (iconKey) {
    case 'python':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 2.5C8.5 2.5 8.8 4 8.8 4v2.3h4.4v.8H6.5C4.5 7.1 3 8.5 3 11.8c0 3.3 1.3 4.8 3.5 4.8h1.5v-2.2c0-1.6 1.3-3 3-3h4.5c1.5 0 2.7-1.2 2.7-2.7V5.2C18.2 3.5 15.5 2.5 12 2.5Z"
            stroke={color}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M12 21.5c3.5 0 3.2-1.5 3.2-1.5v-2.3h-4.4v-.8h6.7c2 0 3.5-1.4 3.5-4.7 0-3.3-1.3-4.8-3.5-4.8H16v2.2c0 1.6-1.3 3-3 3H8.5c-1.5 0-2.7 1.2-2.7 2.7v3.5c0 1.7 2.7 2.7 6.2 2.7Z"
            stroke="#EAB308"
            strokeOpacity="0.72"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <circle cx="10.4" cy="4.9" r="0.8" fill={color} />
          <circle cx="13.6" cy="19.1" r="0.8" fill="#EAB308" fillOpacity="0.8" />
        </svg>
      );

    case 'react':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="2" fill={color} />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke={color} strokeWidth="1.5" />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(60 12 12)"
            stroke={color}
            strokeWidth="1.5"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(120 12 12)"
            stroke={color}
            strokeWidth="1.5"
          />
        </svg>
      );

    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3.5" stroke={color} strokeWidth="1.6" />
          <path
            d="M10.5 10.5v5.1c0 1.3-.7 2-1.9 2-.7 0-1.2-.2-1.6-.6"
            stroke={color}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M17.2 11.4c-.4-.6-1-.9-1.8-.9-1.1 0-1.8.6-1.8 1.5 0 .9.7 1.3 1.8 1.7 1.2.4 2 .8 2 2 0 1.2-.9 1.9-2.2 1.9-1.1 0-1.9-.4-2.4-1.1"
            stroke={color}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'firebase':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M5.5 17.5L8.2 4.5c.2-.8 1.2-1 1.6-.3l2.6 4.7 3.4-3.1c.6-.5 1.5-.2 1.7.6L19 17.5l-7 4-6.5-4Z"
            stroke={color}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M5.5 17.5L12.4 8.9"
            stroke={color}
            strokeOpacity="0.7"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'nodejs':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 2.8L19.8 7.3v9.4L12 21.2l-7.8-4.5V7.3L12 2.8Z"
            stroke={color}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M9.5 15.2V8.8l5 6.4V8.8"
            stroke={color}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'cpp':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 2.8L19.8 7.3v9.4L12 21.2l-7.8-4.5V7.3L12 2.8Z"
            stroke={color}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M11.2 9.2a3.2 3.2 0 1 0 0 5.6"
            stroke={color}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M14.2 12h2.4M15.4 10.8v2.4"
            stroke={color}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'vite':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M20.2 5.2L12.3 19.6c-.15.27-.55.27-.7 0L3.8 5.2c-.2-.37.13-.8.53-.69L12 6.7l7.67-2.19c.4-.11.73.32.53.69Z"
            stroke={color}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M14.8 3.6l-3.4 8.2 2.4-.5-1.4 4.8"
            stroke="#F59E0B"
            strokeOpacity="0.75"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'ml':
    case 'xgboost':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="5.5" cy="7" r="2" stroke={color} strokeWidth="1.5" />
          <circle cx="5.5" cy="17" r="2" stroke={color} strokeWidth="1.5" />
          <circle cx="12" cy="12" r="2.2" stroke={color} strokeWidth="1.5" />
          <circle cx="18.5" cy="7" r="2" stroke={color} strokeWidth="1.5" />
          <circle cx="18.5" cy="17" r="2" stroke={color} strokeWidth="1.5" />
          <path
            d="M7.3 8.1l3 2.5M7.3 15.9l3-2.5M13.8 10.6l2.9-2.5M13.8 13.4l2.9 2.5"
            stroke={color}
            strokeOpacity="0.75"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'sql':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <ellipse cx="12" cy="6.2" rx="7" ry="2.7" stroke={color} strokeWidth="1.6" />
          <path
            d="M5 6.2v5.6c0 1.5 3.1 2.7 7 2.7s7-1.2 7-2.7V6.2"
            stroke={color}
            strokeWidth="1.6"
          />
          <path
            d="M5 11.8v6c0 1.5 3.1 2.7 7 2.7s7-1.2 7-2.7v-6"
            stroke={color}
            strokeWidth="1.6"
          />
        </svg>
      );

    case 'git':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="6.5" cy="6" r="2" stroke={color} strokeWidth="1.6" />
          <circle cx="6.5" cy="18" r="2" stroke={color} strokeWidth="1.6" />
          <circle cx="17.5" cy="9" r="2" stroke={color} strokeWidth="1.6" />
          <path
            d="M6.5 8v8M6.5 12c0-2 2.5-3 9-3"
            stroke={color}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'github':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"
            stroke={color}
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'cloud':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M7.5 18.5h9.2a4.3 4.3 0 0 0 .8-8.53A5.5 5.5 0 0 0 6.8 8.7 4.2 4.2 0 0 0 7.5 18.5Z"
            stroke={color}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'dsa':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="9.5" y="3.5" width="5" height="4" rx="1" stroke={color} strokeWidth="1.5" />
          <rect x="3.5" y="15.5" width="5" height="4" rx="1" stroke={color} strokeWidth="1.5" />
          <rect x="15.5" y="15.5" width="5" height="4" rx="1" stroke={color} strokeWidth="1.5" />
          <path
            d="M12 7.5v3.8M12 11.3H6v4.2M12 11.3h6v4.2"
            stroke={color}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}
