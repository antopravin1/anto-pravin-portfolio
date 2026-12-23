import React from 'react';

// Common wrapper component to eliminate SVG wrapping redundancy
const BrandIcon = ({ className, size, viewBox = '0 0 24 24', width, children, ...props }) => {
  const s = size || 24;
  return (
    <svg
      className={className}
      width={width || s}
      height={s}
      viewBox={viewBox}
      shapeRendering="geometricPrecision"
      {...props}
    >
      {children}
    </svg>
  );
};

export const ReactIcon = (props) => (
  <BrandIcon viewBox="-11.5 -10.23174 23 20.46348" {...props}>
    <ellipse rx="11" ry="4.2" stroke="#61dafb" strokeWidth="1.2" fill="none" />
    <ellipse rx="11" ry="4.2" stroke="#61dafb" strokeWidth="1.2" fill="none" transform="rotate(60)" />
    <ellipse rx="11" ry="4.2" stroke="#61dafb" strokeWidth="1.2" fill="none" transform="rotate(120)" />
    <circle r="2" fill="#61dafb" />
  </BrandIcon>
);

export const JavaScriptIcon = (props) => (
  <BrandIcon viewBox="0 0 24 24" {...props}>
    <rect width="24" height="24" rx="2" fill="#F7DF1E" />
    <text
      x="21.8"
      y="21.2"
      textAnchor="end"
      fill="#232323"
      fontFamily="Outfit, Inter, system-ui, sans-serif"
      fontWeight="800"
      fontSize="11.5"
      letterSpacing="-0.2"
    >
      JS
    </text>
  </BrandIcon>
);

export const TypeScriptIcon = (props) => (
  <BrandIcon {...props}>
    <path fill="#3178c6" d="M0 0h24v24H0z" />
    <path fill="#ffffff" d="M12.44 18.02c-.52.93-1.44 1.57-2.6 1.76-1.35.22-2.73-.24-3.41-1.32-.47-.75-.54-1.74-.54-3.15h2.15c0 .76-.03 1.34.18 1.75.3.56.92.83 1.57.7.54-.1 1.02-.49 1.13-1.07.2-.95-.41-1.57-1.47-2.03l-.74-.32c-1.67-.72-2.71-1.63-2.71-3.6 0-1.8 1.29-3.26 3.16-3.5 1.45-.19 2.82.35 3.42 1.63.45.92.42 2.05.42 2.92h-2.1c0-.76.01-1.25-.18-1.62-.25-.48-.75-.71-1.34-.63-.53.08-.88.47-.94.98-.09.76.35 1.18 1.26 1.57l.79.34c2 .87 3.1 1.99 3.1 3.93 0 1.94-1.26 3.45-3.3 3.65zm10.06-9.52h-5.69v2.02h1.74v7.45h2.2v-7.45h1.75V8.5z" />
  </BrandIcon>
);

export const TailwindIcon = (props) => (
  <BrandIcon {...props}>
    <path fill="#38bdf8" d="M12 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6 12z" />
  </BrandIcon>
);

export const HtmlCssIcon = (props) => {
  const s = props.size || 24;
  return (
    <BrandIcon viewBox="0 0 48 24" width={s * 1.65} {...props}>
      {/* HTML5 Shield */}
      <g transform="translate(1.5, 1)">
        <path fill="#E34F26" d="M1 0h18l-1.6 18.5L10 21l-7.4-2.5z" />
        <path fill="#EF652A" d="M10 1.8v17.4l5.9-1.7L17.2 3.2z" />
        <path fill="#FFFFFF" d="M10 7.2H6.7l-.2-2.3H10V2.7H4.1l.6 6.7H10V7.2zm0 5.9l-2.6-.7-.2-2H4.9l.3 3.9 4.8 1.4v-2.6z" opacity="0.92" />
        <path fill="#FFFFFF" d="M10 7.2v2.2h2.8l-.3 2.9-2.5.7v2.6l4.7-1.4.6-7H10zm0-4.5v2.2h5.5l.2-2.2H10z" />
      </g>
      {/* CSS3 Shield */}
      <g transform="translate(25.5, 1)">
        <path fill="#1572B6" d="M1 0h18l-1.6 18.5L10 21l-7.4-2.5z" />
        <path fill="#33A9DC" d="M10 1.8v17.4l5.9-1.7L17.2 3.2z" />
        <path fill="#FFFFFF" d="M10 7.2H6.7l-.2-2.3H10V2.7H4.1l.6 6.7H10V7.2zm0 5.9l-2.6-.7-.2-2H4.9l.3 3.9 4.8 1.4v-2.6z" opacity="0.92" />
        <path fill="#FFFFFF" d="M10 7.2v2.2h2.8l-.3 2.9-2.5.7v2.6l4.7-1.4.6-7H10zm0-4.5v2.2h5.5l.2-2.2H10z" />
      </g>
    </BrandIcon>
  );
};

export const FramerMotionIcon = (props) => (
  <BrandIcon {...props}>
    <path fill="url(#framer-glow-grad)" d="M0 0h12l12 12H12L0 24V12h12L0 0z" />
    <defs>
      <linearGradient id="framer-glow-grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#ff00c8" />
        <stop offset="50%" stopColor="#b000ff" />
        <stop offset="100%" stopColor="#00f0ff" />
      </linearGradient>
    </defs>
  </BrandIcon>
);

export const NodeIcon = (props) => (
  <BrandIcon {...props}>
    <path fill="#339933" d="M10.74 3.12a2.33 2.33 0 0 1 2.52 0l6.5 3.9a2.33 2.33 0 0 1 1.2 2v7.8a2.33 2.33 0 0 1-1.2 2l-6.5 3.9a2.33 2.33 0 0 1-2.52 0l-6.5-3.9a2.33 2.33 0 0 1-1.2-2v-7.8a2.33 2.33 0 0 1 1.2-2z" />
    <path fill="#ffffff" d="M12 6.5l4.5 2.6v5.2L12 17l-4.5-2.7V9.1L12 6.5zm0 1.5l-3 1.7v3.5l3 1.8 3-1.8V9.7l-3-1.7z" opacity="0.8" />
  </BrandIcon>
);

export const ExpressIcon = (props) => (
  <BrandIcon viewBox="0 0 24 24" {...props}>
    <text
      x="50%"
      y="56%"
      dominantBaseline="middle"
      textAnchor="middle"
      fill="currentColor"
      className="text-text-primary"
      fontFamily="Inter, system-ui, sans-serif"
      fontWeight="400"
      fontSize="14"
      letterSpacing="-0.8"
    >
      ex
    </text>
  </BrandIcon>
);

export const RestApiIcon = (props) => (
  <BrandIcon fill="none" stroke="#60a5fa" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
  </BrandIcon>
);

export const GraphQLIcon = (props) => (
  <BrandIcon viewBox="-1.5 -1.5 27 27" fill="none" stroke="#E10098" strokeWidth="1.5" {...props}>
    <polygon points="12,2 20.66,7 20.66,17 12,22 3.34,17 3.34,7" fill="none" />
    <polygon points="12,22 20.66,17 20.66,7 12,2 3.34,7 3.34,17" transform="rotate(30 12 12)" fill="none" />
    <circle cx="12" cy="2" r="1.8" fill="#E10098" />
    <circle cx="20.66" cy="7" r="1.8" fill="#E10098" />
    <circle cx="20.66" cy="17" r="1.8" fill="#E10098" />
    <circle cx="12" cy="22" r="1.8" fill="#E10098" />
    <circle cx="3.34" cy="17" r="1.8" fill="#E10098" />
    <circle cx="3.34" cy="7" r="1.8" fill="#E10098" />
    <circle cx="12" cy="12" r="2.8" fill="#E10098" />
  </BrandIcon>
);

export const FastApiIcon = (props) => (
  <BrandIcon viewBox="0 0 64 64" {...props}>
    <g transform="matrix(0.96564264,0,0,0.96251987,-899.3295,194.86874)">
      <circle
        fill="#009688"
        cx="964.56165"
        cy="-169.22266"
        r="33.234192" />
      <path
        fill="#ffffff"
        d="m 962.2685,-187.40837 -6.64403,14.80375 -3.03599,6.76393 -6.64456,14.80375 30.59142,-21.56768 h -14.35312 l 20.99715,-14.80375 z" />
    </g>
  </BrandIcon>
);

export const MongoIcon = (props) => (
  <BrandIcon {...props}>
    <path fill="#47A248" d="M12 1.5C11.5 3 7 9.5 7 13.5c0 3 2.2 5.3 5 5.5V1.5z" />
    <path fill="#589636" d="M12 1.5c.5 1.5 5 8 5 12 0 3-2.2 5.3-5 5.5V1.5z" />
    <path fill="#3F3F3F" d="M11.5 19v3.5c0 .3.2.5.5.5s.5-.2.5-.5V19h-1z" />
  </BrandIcon>
);

export const PostgresIcon = (props) => (
  <BrandIcon fill="none" {...props}>
    <path d="M12 2C6.48 2 2 6.48 2 12c0 2.8 1.15 5.3 3 7.1v-1.9c-.6-.6-1-1.4-1-2.3 0-1.8 1.4-3.2 3.2-3.2.6 0 1.1.2 1.5.5.3-.3.8-.5 1.3-.5.5 0 .9.2 1.2.5.3-.2.7-.3 1.1-.3 1.1 0 2 .9 2 2 0 .6-.3 1.1-.7 1.4.2.3.3.7.3 1.1v3.5c1.8-1.8 3-4.3 3-7.1 0-5.52-4.48-10-10-10z" fill="#336791" />
    <path d="M12 6.5a4 4 0 0 0-4 4c0 1.2.5 2.3 1.3 3.1.2.2.5.3.7.1.2-.2.2-.5 0-.7-.6-.6-1-1.5-1-2.5 0-1.7 1.3-3 3-3s3 1.3 3 3c0 1-.4 1.9-1 2.5-.2.2-.2.5 0 .7.2.2.5.1.7-.1.8-.8 1.3-1.9 1.3-3.1a4 4 0 0 0-4-4z" fill="#336791" />
  </BrandIcon>
);

export const FirebaseIcon = (props) => (
  <BrandIcon {...props}>
    <path fill="#FFCA28" d="M3.89 15.75L9.67 4.14c.26-.52.98-.52 1.24 0l1.83 3.66-9.85 7.95z" />
    <path fill="#F57C00" d="M16.48 10.32L12 1.39c-.32-.64-1.23-.64-1.55 0L8.62 5.05l7.86 5.27z" />
    <path fill="#FF9100" d="M12.5 23.5l8.77-5.06c.64-.37.9-.99.58-1.53L12.5 3.5l-8.77 14.9c-.32.54-.06 1.16.58 1.53l8.77 5.06z" />
  </BrandIcon>
);

export const DockerIcon = (props) => (
  <BrandIcon {...props}>
    <path fill="#2496ED" d="M13.962 10.395h-1.25V9.112h1.25V10.4zm0-1.487h-1.25V7.625h1.25v1.288zm-1.523 1.487H11.19V9.112h1.25V10.4zm0-1.487H11.19V7.625h1.25v1.288zm-1.524 1.487H9.665V9.112h1.25v1.288zm0-1.487H9.665V7.625h1.25v1.288zm-1.524 1.487H8.14V9.112h1.25v1.288zm0-1.487H8.14V7.625h1.25v1.288zm4.571-2.973h-1.25V5.594h1.25V6.88zm0-1.487h-1.25V4.106h1.25v1.288zm-1.523 1.487H11.19V5.594h1.25V6.88zm0-1.487H11.19V4.106h1.25v1.288zm3.047 2.973h-1.25V9.112h1.25V10.4zm1.524 0h-1.25V9.112h1.25V10.4zm0-1.487h-1.25V7.625h1.25v1.288zm1.524 1.487h-1.25V9.112h1.25V10.4zM24 12.3c-.6 0-1.2.2-1.7.5-.9-1.1-2.2-1.8-3.7-1.8h-.4v2h.4c1.1 0 2 .9 2 2 0 1.1-.9 2-2 2H1.9c-.3 0-.6-.1-.9-.2.3 1.3 1.3 2.2 2.6 2.2h14.7c1.7 0 3-1.3 3-3V13.5c1.1-.1 1.9-.9 2.2-1.9-.2.3-.5.7-.5.7z" />
  </BrandIcon>
);

export const AwsIcon = (props) => (
  <BrandIcon viewBox="0 0 24 24" fill="none" {...props}>
    <path d="M18 10h-.08A6 6 0 0 0 6 10h-.08a4.5 4.5 0 0 0-.84 8.92h13.84A4.5 4.5 0 0 0 18 10z" stroke="#232F3E" strokeWidth="2" strokeLinecap="round" />
    <path d="M6 15c2 2.5 6 3.5 10 0" stroke="#FF9900" strokeWidth="2" strokeLinecap="round" />
    <path d="M15 15.5l1.5-.5-1-1.5" stroke="#FF9900" strokeWidth="2" strokeLinecap="round" />
  </BrandIcon>
);

export const GitIcon = (props) => (
  <BrandIcon viewBox="0 0 24 24" {...props}>
    <path
      fill="currentColor"
      className="text-text-primary"
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
    />
  </BrandIcon>
);

export const PostmanIcon = (props) => (
  <BrandIcon viewBox="0 0 24 24" fill="none" {...props}>
    <circle cx="12" cy="12" r="11" fill="#FF6C37" />
    <path d="M16 8l-6.5 2.5 1.5 1.5L16 8zM8 16l2.5-6.5-4 4.5L8 16z" fill="#ffffff" />
    <circle cx="12" cy="12" r="1.5" fill="#ffffff" />
  </BrandIcon>
);

export const FigmaIcon = (props) => (
  <BrandIcon viewBox="0 0 24 24" {...props}>
    <path d="M8.5 2h3.5v6.67H8.5a3.33 3.33 0 1 1 0-6.67z" fill="#F24E1E" />
    <path d="M12 2h3.5a3.33 3.33 0 0 1 0 6.67H12V2z" fill="#FF7262" />
    <path d="M8.5 8.67H12v6.66H8.5a3.33 3.33 0 1 1 0-6.66z" fill="#A259FF" />
    <path d="M12 12a3.33 3.33 0 1 1 6.67 0A3.33 3.33 0 0 1 12 12z" fill="#1ABC9C" />
    <path d="M8.5 15.33H12v3.34a3.33 3.33 0 1 1-3.5-3.34z" fill="#0ACF83" />
  </BrandIcon>
);

export const VsCodeIcon = (props) => (
  <BrandIcon {...props}>
    <path d="M23.98 6.09a.78.78 0 0 0-.25-.33L17.7 2.05a.79.79 0 0 0-.91.07L11.5 6.3 3.82.9a.79.79 0 0 0-.95.07L.25 2.76a.79.79 0 0 0-.05 1.13L4.92 8.4.2 12.06a.79.79 0 0 0 0 1.17l2.67 1.83a.79.79 0 0 0 .95.07l7.68-5.4 5.29 4.18a.79.79 0 0 0 .91.07l6.03-3.71a.79.79 0 0 0 .25-.33.79.79 0 0 0 0-.6V6.69a.79.79 0 0 0 0-.6zM17.47 13.6L12.5 9.7l4.97-3.9v7.8z" fill="#007ACC" />
  </BrandIcon>
);

export const MySqlIcon = (props) => (
  <BrandIcon viewBox="0 0 24 24" {...props}>
    <path
      fill="#00758F"
      d="M20.6 18.2c-.8-.3-1.6-.5-2.5-.4-.4-.7-.9-1.4-1.5-2 .6-.9.9-1.9.7-2.8-.2-.7-.7-1.1-1.3-1-.5.1-.9.4-1.2.8-1-1.4-2.5-2.8-4.5-3.8-1.5-.8-3.3-1.3-5-1.2-.5 0-.8.2-.9.5-.1.3.1.7.4.9.9.6 1.8 1.4 2.5 2.4-1.1.4-2 .9-2.7 1.6-.2.2-.2.6 0 .8.2.2.5.2.8.1.9-.6 1.9-1.1 3-1.3.8.9 1.5 1.9 2.1 3-.6.1-1.3.2-1.9.5-.3.1-.4.4-.3.7.1.3.4.4.7.3.8-.2 1.6-.3 2.4-.2.8.6 1.8 1 2.9 1.1.4.8 1 1.4 1.7 1.8.3.2.7.1.8-.2.2-.3.1-.6-.2-.8-.5-.3-.9-.7-1.2-1.2.8.1 1.6.3 2.3.7.3.1.6 0 .8-.3.1-.3 0-.6-.4-.7zM9.2 9.4c-.3 0-.6-.2-.6-.5s.2-.5.6-.5c.3 0 .6.2.6.5s-.3.5-.6.5z"
    />
  </BrandIcon>
);

export const MsSqlIcon = (props) => (
  <BrandIcon {...props}>
    <rect width="24" height="24" rx="5" fill="#cc292b" />
    <text x="50%" y="58%" dominantBaseline="middle" textAnchor="middle" fill="#ffffff" fontFamily="Outfit, Inter, sans-serif" fontWeight="900" fontSize="7.5" letterSpacing="0.3">MSSQL</text>
  </BrandIcon>
);

export const VueIcon = (props) => (
  <BrandIcon {...props}>
    <path fill="#41B883" d="M2 3h4l6 10.5L18 3h4L12 20.5 2 3z" />
    <path fill="#35495E" d="M6 3h3.6L12 7.2 14.4 3H18l-6 10.5L6 3z" />
  </BrandIcon>
);

export const BootstrapIcon = (props) => (
  <BrandIcon viewBox="0 0 24 24" {...props}>
    <path
      fill="#7952B3"
      d="M5.2 2.5h13.6c1.5 0 2.7 1.2 2.7 2.7v1.3c0 1.4.6 2.8 1.5 3.8.4.4.4 1 0 1.4-.9 1-1.5 2.4-1.5 3.8v1.3c0 1.5-1.2 2.7-2.7 2.7H5.2c-1.5 0-2.7-1.2-2.7-2.7v-1.3c0-1.4-.6-2.8-1.5-3.8-.4-.4-.4-1 0-1.4.9-1 1.5-2.4 1.5-3.8V5.2c0-1.5 1.2-2.7 2.7-2.7z"
    />
    <path
      fill="#FFFFFF"
      d="M9.2 6.8h3.7c1.6 0 2.6.8 2.6 2.1 0 .9-.6 1.6-1.4 1.9v.1c1.1.2 1.8 1 1.8 2.1 0 1.5-1.1 2.4-2.9 2.4H9.2V6.8zm1.6 3.5h1.8c.9 0 1.4-.4 1.4-1.1 0-.7-.5-1.1-1.3-1.1h-1.9v2.2zm0 3.8h2c1 0 1.5-.4 1.5-1.2 0-.8-.5-1.2-1.6-1.2h-1.9v2.4z"
    />
  </BrandIcon>
);

export const PythonIcon = (props) => (
  <BrandIcon {...props}>
    <path fill="#3776AB" d="M11.9 2C7.8 2 8.1 3.8 8.1 3.8v1.9h4v.6H6.5S4 6 4 9.7s2.2 3.6 2.2 3.6h1.3v-1.8s-.1-2.2 2.1-2.2h3.7s2.1 0 2.1-2V4.1S15.7 2 11.9 2zm-1.9 1.2c.4 0 .7.3.7.7s-.3.7-.7.7-.7-.3-.7-.7.3-.7.7-.7z" />
    <path fill="#FFD43B" d="M12.1 22c4.1 0 3.8-1.8 3.8-1.8v-1.9h-4v-.6h5.6S20 18 20 14.3s-2.2-3.6-2.2-3.6h-1.3v1.8s.1 2.2-2.1 2.2h-3.7s-2.1 0-2.1 2v3.2S8.3 22 12.1 22zm1.9-1.2c-.4 0-.7-.3-.7-.7s.3-.7.7-.7.7.3.7.7-.3.7-.7.7z" />
  </BrandIcon>
);

export const DjangoIcon = (props) => (
  <BrandIcon {...props}>
    <rect width="24" height="24" rx="5" fill="#092E20" />
    <text x="50%" y="58%" dominantBaseline="middle" textAnchor="middle" fill="#ffffff" fontFamily="Outfit, Inter, sans-serif" fontWeight="900" fontSize="10">dj</text>
  </BrandIcon>
);

export const IonicIcon = (props) => (
  <BrandIcon {...props}>
    <circle cx="12" cy="12" r="9.5" fill="none" stroke="#3880FF" strokeWidth="1.8" />
    <circle cx="12" cy="12" r="4.2" fill="#3880FF" />
    <circle cx="18.6" cy="5.4" r="1.8" fill="#3880FF" />
  </BrandIcon>
);

export const PlayConsoleIcon = (props) => (
  <BrandIcon {...props}>
    <path fill="#4285F4" d="M4 3.5v17c0 .6.6 1 1.1.7l9.2-9.2L5.1 2.8C4.6 2.5 4 2.9 4 3.5z" />
    <path fill="#34A853" d="M14.3 12l3.1-3.1-11.2-6.4c-.4-.2-.8-.1-1.1.3L14.3 12z" />
    <path fill="#FBBC05" d="M17.4 15.1L20.5 13.3c.7-.4.7-1.4 0-1.8l-3.1-1.8L14.3 12l3.1 3.1z" />
    <path fill="#EA4335" d="M14.3 12L5.1 21.2c.3.4.7.5 1.1.3l11.2-6.4L14.3 12z" />
  </BrandIcon>
);

export const SwaggerIcon = (props) => (
  <BrandIcon {...props}>
    <circle cx="12" cy="12" r="10.5" fill="#85EA2D" />
    <text x="50%" y="56%" dominantBaseline="middle" textAnchor="middle" fill="#173647" fontFamily="monospace" fontWeight="900" fontSize="9">{`{...}`}</text>
  </BrandIcon>
);

export const AiToolsIcon = (props) => (
  <BrandIcon fill="none" stroke="#8b5cf6" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8L12 2z" fill="#8b5cf6" fillOpacity="0.2" />
  </BrandIcon>
);

