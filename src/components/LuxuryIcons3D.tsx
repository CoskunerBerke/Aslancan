import React, { useId } from 'react';

interface Icon3DProps {
  className?: string;
}

/**
 * 1. CottonLoom3D — Glossy 3D folded luxury cotton towel stack (56px default)
 * Studio-lit champagne-gold & obsidian-ceramic specular depth.
 */
export const CottonLoom3D: React.FC<Icon3DProps> = ({ className = 'w-14 h-14' }) => {
  const id = useId().replace(/:/g, '');
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`float-3d-icon drop-shadow-[0_12px_18px_rgba(9,9,11,0.28)] ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`cl-gold-${id}`} x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFBF2" />
          <stop offset="32%" stopColor="#EDD09B" />
          <stop offset="68%" stopColor="#C19453" />
          <stop offset="100%" stopColor="#725224" />
        </linearGradient>
        <linearGradient id={`cl-obs-${id}`} x1="10" y1="18" x2="54" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#433F3A" />
          <stop offset="45%" stopColor="#1B1917" />
          <stop offset="100%" stopColor="#09090B" />
        </linearGradient>
        <linearGradient id={`cl-top-${id}`} x1="12" y1="9" x2="50" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="45%" stopColor="#EFE0C3" />
          <stop offset="100%" stopColor="#B88E52" />
        </linearGradient>
        <radialGradient id={`cl-sh-${id}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#09090B" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#09090B" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="32" cy="56.5" rx="23" ry="4.5" fill={`url(#cl-sh-${id})`} />

      {/* Bottom obsidian plush towel tier */}
      <rect x="7" y="37" width="50" height="14.5" rx="7.25" fill={`url(#cl-obs-${id})`} />
      <rect
        x="7.8"
        y="37.8"
        width="48.4"
        height="12.9"
        rx="6.45"
        stroke={`url(#cl-gold-${id})`}
        strokeWidth="1"
        strokeOpacity="0.65"
      />
      <path d="M16 44.2H48" stroke={`url(#cl-gold-${id})`} strokeWidth="1.8" strokeLinecap="round" />

      {/* Middle sculpted champagne-gold towel tier */}
      <rect x="10.5" y="23.5" width="43" height="14.5" rx="7.25" fill={`url(#cl-gold-${id})`} />
      <path d="M17.5 25.2H46.5" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" strokeOpacity="0.85" />
      <rect x="15" y="29.4" width="34" height="3.2" rx="1.6" fill="#09090B" fillOpacity="0.34" />

      {/* Top glossy pearl-gold towel tier */}
      <rect x="14" y="10" width="36" height="14.5" rx="7.25" fill={`url(#cl-top-${id})`} />
      <rect
        x="14.8"
        y="10.8"
        width="34.4"
        height="12.9"
        rx="6.45"
        stroke="#FFFFFF"
        strokeWidth="1"
        strokeOpacity="0.82"
      />
      <path
        d="M21 14.8C18.7 14.8 17.4 16 17.4 17.3C17.4 18.6 18.7 19.8 21 19.8H43.5"
        stroke="#7A5C2E"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeOpacity="0.65"
      />
    </svg>
  );
};

/**
 * 2. QualityCrown3D — Glossy 3D obsidian-ceramic medallion with metallic gold prism star
 */
export const QualityCrown3D: React.FC<Icon3DProps> = ({ className = 'w-14 h-14' }) => {
  const id = useId().replace(/:/g, '');
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`float-3d-icon drop-shadow-[0_12px_18px_rgba(9,9,11,0.3)] ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`qc-rim-${id}`} x1="10" y1="6" x2="54" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="30%" stopColor="#EDD09B" />
          <stop offset="68%" stopColor="#B88B49" />
          <stop offset="100%" stopColor="#684B20" />
        </linearGradient>
        <radialGradient id={`qc-core-${id}`} cx="32%" cy="24%" r="72%">
          <stop offset="0%" stopColor="#4A4640" />
          <stop offset="48%" stopColor="#181715" />
          <stop offset="100%" stopColor="#09090B" />
        </radialGradient>
        <linearGradient id={`qc-star-${id}`} x1="20" y1="15" x2="44" y2="45" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="42%" stopColor="#ECD09A" />
          <stop offset="100%" stopColor="#8A642E" />
        </linearGradient>
        <radialGradient id={`qc-sh-${id}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#09090B" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#09090B" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="32" cy="57.5" rx="19" ry="4" fill={`url(#qc-sh-${id})`} />
      <circle cx="32" cy="33" r="23.5" fill="#09090B" fillOpacity="0.5" />
      <circle cx="32" cy="29.5" r="23.5" fill={`url(#qc-rim-${id})`} />

      <path
        d="M15 17C19.6 11.4 25.5 8.2 32 8.2C38.5 8.2 44.4 11.4 49 17"
        stroke="#FFFFFF"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeOpacity="0.88"
      />

      <circle cx="32" cy="29.5" r="18.4" fill={`url(#qc-core-${id})`} />
      <circle
        cx="32"
        cy="29.5"
        r="16.4"
        stroke={`url(#qc-rim-${id})`}
        strokeWidth="0.9"
        strokeOpacity="0.55"
      />

      {/* Specular glass arc across upper disc */}
      <path
        d="M18.5 23C21.5 16.5 27.5 13.5 34.5 14"
        stroke="#FFFFFF"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeOpacity="0.22"
      />

      <path
        d="M32 15.5L35.6 26L46 29.5L35.6 33L32 43.5L28.4 33L18 29.5L28.4 26L32 15.5Z"
        fill={`url(#qc-star-${id})`}
      />
      <path
        d="M32 15.5L35.6 26L46 29.5L35.6 33L32 43.5V15.5Z"
        fill="#6D4F24"
        fillOpacity="0.3"
      />
      <circle cx="32" cy="29.5" r="2.8" fill="#FFFFFF" />
    </svg>
  );
};

/**
 * 3. FreightCube3D — Glossy 3D isometric wholesale bale / shipping cube
 */
export const FreightCube3D: React.FC<Icon3DProps> = ({ className = 'w-14 h-14' }) => {
  const id = useId().replace(/:/g, '');
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`float-3d-icon drop-shadow-[0_12px_18px_rgba(9,9,11,0.3)] ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`fc-top-${id}`} x1="12" y1="7" x2="52" y2="29" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="45%" stopColor="#E9CB95" />
          <stop offset="100%" stopColor="#B88E52" />
        </linearGradient>
        <linearGradient id={`fc-left-${id}`} x1="10" y1="20" x2="32" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3B3834" />
          <stop offset="100%" stopColor="#09090B" />
        </linearGradient>
        <linearGradient id={`fc-right-${id}`} x1="32" y1="20" x2="54" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#C89D5C" />
          <stop offset="100%" stopColor="#65481F" />
        </linearGradient>
        <radialGradient id={`fc-sh-${id}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#09090B" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#09090B" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="32" cy="57.5" rx="21" ry="4.2" fill={`url(#fc-sh-${id})`} />
      <path d="M32 7L54.5 19.5L32 32L9.5 19.5L32 7Z" fill={`url(#fc-top-${id})`} />
      <path d="M9.5 19.5L32 32V54.5L9.5 42V19.5Z" fill={`url(#fc-left-${id})`} />
      <path d="M54.5 19.5L32 32V54.5L54.5 42V19.5Z" fill={`url(#fc-right-${id})`} />

      {/* Gloss strapping band */}
      <path
        d="M20.5 13.4L43.2 25.8V48.2"
        stroke="#FFFFFF"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeOpacity="0.92"
      />
      <path d="M10.5 19.5L32 31.4L53.5 19.5" stroke="#FFFFFF" strokeWidth="1.3" strokeOpacity="0.85" />
      <path d="M32 32V53.5" stroke="#FFF6E5" strokeWidth="1.1" strokeOpacity="0.55" />
      <path d="M14.5 30L25.5 36V41.8L14.5 35.8V30Z" fill="#E5C99B" fillOpacity="0.92" />
    </svg>
  );
};

/**
 * 4. BathrobeSculpt3D — Glossy 3D tailored shawl-collar bathrobe torso emblem
 */
export const BathrobeSculpt3D: React.FC<Icon3DProps> = ({ className = 'w-14 h-14' }) => {
  const id = useId().replace(/:/g, '');
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`float-3d-icon drop-shadow-[0_12px_18px_rgba(9,9,11,0.3)] ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`br-body-${id}`} x1="12" y1="11" x2="52" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#43403C" />
          <stop offset="48%" stopColor="#191816" />
          <stop offset="100%" stopColor="#09090B" />
        </linearGradient>
        <linearGradient id={`br-gold-${id}`} x1="18" y1="8" x2="46" y2="52" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="38%" stopColor="#E9CA94" />
          <stop offset="76%" stopColor="#B28444" />
          <stop offset="100%" stopColor="#6D4F24" />
        </linearGradient>
        <radialGradient id={`br-sh-${id}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#09090B" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#09090B" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="32" cy="57.5" rx="19" ry="4" fill={`url(#br-sh-${id})`} />
      <path
        d="M23 10.5L10.5 18.8L14.8 30.2L19.8 27V51.2C19.8 53 21.2 54.4 23 54.4H41C42.8 54.4 44.2 53 44.2 51.2V27L49.2 30.2L53.5 18.8L41 10.5H23Z"
        fill={`url(#br-body-${id})`}
        stroke={`url(#br-gold-${id})`}
        strokeWidth="1.35"
        strokeOpacity="0.7"
      />

      <path
        d="M23 10.5L32 31.2L41 10.5L37.4 9L32 21.4L26.6 9L23 10.5Z"
        fill={`url(#br-gold-${id})`}
      />
      <path d="M26.6 11L32 23.2L37.4 11" stroke="#FFFFFF" strokeWidth="1.1" strokeOpacity="0.82" />

      <rect x="18.8" y="34" width="26.4" height="5" rx="2.5" fill={`url(#br-gold-${id})`} />
      <path d="M21 35.4H43" stroke="#FFFFFF" strokeWidth="1.1" strokeOpacity="0.8" />
      <path d="M30.5 38.8L26.8 50L30.8 49L33 38.8H30.5Z" fill={`url(#br-gold-${id})`} />
      <path d="M33.5 38.8L37.2 50L33.2 49L31.5 38.8H33.5Z" fill="#9E7339" />
      <circle cx="32" cy="36.5" r="3.2" fill="#FFFFFF" stroke="#8C6730" strokeWidth="1.1" />
    </svg>
  );
};

/**
 * 5. ShieldDrop3D — Glossy 3D obsidian-ceramic shield & metallic pearl droplet
 */
export const ShieldDrop3D: React.FC<Icon3DProps> = ({ className = 'w-14 h-14' }) => {
  const id = useId().replace(/:/g, '');
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`float-3d-icon drop-shadow-[0_12px_18px_rgba(9,9,11,0.3)] ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`sd-rim-${id}`} x1="12" y1="7" x2="52" y2="55" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="35%" stopColor="#ECCD96" />
          <stop offset="75%" stopColor="#B38747" />
          <stop offset="100%" stopColor="#694C22" />
        </linearGradient>
        <linearGradient id={`sd-body-${id}`} x1="16" y1="11" x2="48" y2="52" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#423E3A" />
          <stop offset="52%" stopColor="#161513" />
          <stop offset="100%" stopColor="#09090B" />
        </linearGradient>
        <radialGradient id={`sd-drop-${id}`} cx="32%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="42%" stopColor="#F3D8A8" />
          <stop offset="100%" stopColor="#8E6731" />
        </radialGradient>
        <radialGradient id={`sd-sh-${id}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#09090B" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#09090B" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="32" cy="57.5" rx="17" ry="4" fill={`url(#sd-sh-${id})`} />
      <path
        d="M32 6.5L51.5 14.2V30.5C51.5 42.9 43.2 51.8 32 55.5C20.8 51.8 12.5 42.9 12.5 30.5V14.2L32 6.5Z"
        fill={`url(#sd-rim-${id})`}
      />
      <path
        d="M32 10.3L48.1 16.7V30.4C48.1 40.7 41.3 48.2 32 51.6C22.7 48.2 15.9 40.7 15.9 30.4V16.7L32 10.3Z"
        fill={`url(#sd-body-${id})`}
      />
      <path
        d="M32 10.3L15.9 16.7V30.4C15.9 40.7 22.7 48.2 32 51.6V10.3Z"
        fill="#FFFFFF"
        fillOpacity="0.06"
      />
      <path d="M15 15.4L32 8.6L49 15.4" stroke="#FFFFFF" strokeWidth="1.35" strokeLinecap="round" strokeOpacity="0.86" />

      <path
        d="M32 18C32 18 41.4 28.2 41.4 34.2C41.4 39.4 37.2 43.4 32 43.4C26.8 43.4 22.6 39.4 22.6 34.2C22.6 28.2 32 18 32 18Z"
        fill={`url(#sd-drop-${id})`}
      />
      <path
        d="M27.4 32.4C27 35.1 28.3 38 30.8 39"
        stroke="#FFFFFF"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeOpacity="0.92"
      />
    </svg>
  );
};
