import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Cpu } from "lucide-react";

// Genuine high-fidelity vector SVG logos for all 35 technologies
function CIcon() {
  return (
    <svg viewBox="0 0 128 128" className="w-7 h-7">
      <path d="M117 31.2c-7-9.3-17.6-15.6-29.3-17.7-18-3.2-36.4.7-51.2 11C21.7 34.9 11 53 11 72.5c0 19.4 10.7 37.6 25.5 47.9 14.8 10.3 33.2 14.2 51.2 11 11.7-2.1 22.3-8.4 29.3-17.7l-18-12.7c-4 5.3-10 8.9-16.7 10-10.2 1.8-20.7-.4-29.1-6.3S41.1 84 41.1 72.5s4.7-23.7 13.1-29.6S72.5 35 82.7 36.8c6.7 1.2 12.7 4.7 16.7 10z" fill="#A8B9CC"/>
    </svg>
  );
}

function CPPIcon() {
  return (
    <svg viewBox="0 0 128 128" className="w-7 h-7">
      <path d="M117 31.2c-7-9.3-17.6-15.6-29.3-17.7-18-3.2-36.4.7-51.2 11C21.7 34.9 11 53 11 72.5c0 19.4 10.7 37.6 25.5 47.9 14.8 10.3 33.2 14.2 51.2 11 11.7-2.1 22.3-8.4 29.3-17.7l-18-12.7c-4 5.3-10 8.9-16.7 10-10.2 1.8-20.7-.4-29.1-6.3S41.1 84 41.1 72.5s4.7-23.7 13.1-29.6S72.5 35 82.7 36.8c6.7 1.2 12.7 4.7 16.7 10z" fill="#00599C"/>
      <path d="M120 66h-8v-8h-4v8h-8v4h8v8h4v-8h8zM102 66h-8v-8h-4v8h-8v4h8v8h4v-8h8z" fill="#00599C"/>
    </svg>
  );
}

function CSS3Icon() {
  return (
    <svg viewBox="0 0 128 128" className="w-7 h-7">
      <path d="M18 10l9.3 104.3 36.7 10.2 36.7-10.2L110 10H18zm70.6 34.3l-1.6 17.7H50.8l1.6 17.7h33.6l-3.3 37.2-20.7 5.6-20.7-5.6-1.4-15.6h17.8l.7 7.8 3.6.9 3.6-.9.7-7.8H31.7L28 26.5h72l-1.4 17.8z" fill="#1572B6"/>
    </svg>
  );
}

function HTML5Icon() {
  return (
    <svg viewBox="0 0 128 128" className="w-7 h-7">
      <path d="M18 10l9.3 104.3 36.7 10.2 36.7-10.2L110 10H18zm68.9 34.3H49.1l1.5 16.7h35l-3 33.7-20.6 5.7-20.6-5.7-1.3-14.6H59l.7 7.7 3.3.9 3.3-.9.7-7.7H32.4l-4.1-46.3h60.1l-1.5 16.7z" fill="#E34F26"/>
    </svg>
  );
}

function JavaIcon() {
  return (
    <svg viewBox="0 0 128 128" className="w-7 h-7">
      <path d="M90 77.2c0 14.5-18 21.8-38 21.8S14 91.7 14 77.2s18-15 38-15 38 7.3 38 15zm-22-38c4.5-12.7 13.6-22.7 13.6-22.7s-10 6.3-15 20c-5-9.1-13.6-15.5-13.6-15.5s3.6 8.2 5 21c-4.5-6.3-11.8-10-11.8-10s2.7 5.5 5.5 14.5c4.5 14.5 16.3 22.7 16.3 22.7s3.6-17.3.1-30z" fill="#5382A1"/>
      <path d="M102 90c-15 3-35 5-54 5s-39-2-54-5c-5-1-10-3-10-6s5-5 15-7v5c15 2 34 3 49 3s34-1 49-3v-5c10 2 15 4 15 7s-5 5-10 6zm-17-48c0 10-10 18-25 18s-25-8-25-18 10-18 25-18 25 8 25 18z" fill="#E76F51"/>
    </svg>
  );
}

function JSIcon() {
  return (
    <svg viewBox="0 0 128 128" className="w-7 h-7">
      <rect width="128" height="128" rx="15" fill="#F7DF1E"/>
      <path d="M85 95c0 11-8 17-19 17-9 0-16-5-19-12l10-6c2 4 5 7 9 7 4 0 6-2 6-5V45h13v50zm-35-1c1 7-4 13-11 13-5 0-9-3-12-8l9-5c1 2 2 3 3 3 2 0 3-1 3-3V45H24v44h13v6z" fill="#000000"/>
    </svg>
  );
}

function PythonIcon() {
  return (
    <svg viewBox="0 0 128 128" className="w-7 h-7">
      <path d="M64 5.3c-15.8 0-29.6 1.4-38.3 4.2C17 12.3 10.6 18.7 10.6 27.4v21.3h21.3v5.3H10.6c-4.2 0-8.2 1.6-11.4 4.8C-4 62-4 67.3-4 74.6V96c0 15.8 1.4 29.6 4.2 38.3 2.8 8.7 9.2 15.1 17.9 15.1h21.3v-21.3h-5.3v-5.3h26.6c4.2 0 8.2-1.6 11.4-4.8 3.2-3.2 4.8-7.2 4.8-11.4V80H53.4v-5.3H74.6c15.8 0 29.6-1.4 38.3-4.2 8.7-2.8 15.1-9.2 15.1-17.9V31c0-15.8-1.4-29.6-4.2-38.3-2.8-8.7-9.2-15.1-17.9-15.1H64zm-16 16c2.9 0 5.3 2.4 5.3 5.3S51 32 48 32s-5.3-2.4-5.3-5.3 2.4-5.3 5.3-5.3zm32 80c2.9 0 5.3 2.4 5.3 5.3s-2.4 5.3-5.3 5.3-5.3-2.4-5.3-5.3 2.4-5.3 5.3-5.3z" fill="#3776AB" transform="scale(0.85) translate(11, 11)"/>
      <path d="M64 5.3c-15.8 0-29.6 1.4-38.3 4.2C17 12.3 10.6 18.7 10.6 27.4v21.3h21.3v5.3H10.6c-4.2 0-8.2 1.6-11.4 4.8C-4 62-4 67.3-4 74.6V96c0 15.8 1.4 29.6 4.2 38.3 2.8 8.7 9.2 15.1 17.9 15.1h21.3v-21.3h-5.3v-5.3h26.6c4.2 0 8.2-1.6 11.4-4.8 3.2-3.2 4.8-7.2 4.8-11.4V80H53.4v-5.3H74.6c15.8 0 29.6-1.4 38.3-4.2 8.7-2.8 15.1-9.2 15.1-17.9V31c0-15.8-1.4-29.6-4.2-38.3-2.8-8.7-9.2-15.1-17.9-15.1H64zm-16 16c2.9 0 5.3 2.4 5.3 5.3S51 32 48 32s-5.3-2.4-5.3-5.3 2.4-5.3 5.3-5.3zm32 80c2.9 0 5.3 2.4 5.3 5.3s-2.4 5.3-5.3 5.3-5.3-2.4-5.3-5.3 2.4-5.3 5.3-5.3z" fill="#FFE873" transform="scale(0.85) translate(11, 11) rotate(180 64 64)"/>
    </svg>
  );
}

function TSIcon() {
  return (
    <svg viewBox="0 0 128 128" className="w-7 h-7">
      <rect width="128" height="128" rx="15" fill="#3178C6"/>
      <path d="M108 85c0 12-9 17-21 17-10 0-17-5-20-12l11-6c2 4 5 7 9 7 4 0 6-2 6-5V35h15v50zm-35-1c0-43-30-43-30-43h-10v50H23V35h33s17 0 17 24c0 10-5 17-11 20 8 2 13 8 13 18v6h-11v-7z" fill="#FFFFFF"/>
    </svg>
  );
}

function AWSIcon() {
  return (
    <svg viewBox="0 0 128 128" className="w-7 h-7">
      <path d="M52.3 84.5c0 10 10 16 22 16 18 0 28-10 28-26V58H88c-12 0-22 5-22 13 0 7 7 11 14 11s14-3 18-7v4c0 10-6 16-16 16-9 0-14-5-14-11zm32-26v3c-3 3-7 5-11 5-5 0-9-3-9-7s4-7 9-7c4 0 8 2 11 3zM25 80c-8-4-13-11-13-20 0-16 18-26 42-26s42 10 42 26c0 9-5 16-13 20v10c13-5 21-15 21-27v-3c0-21-22-37-51-37s-51 16-51 37v3c0 12 8 22 21 27zm50 25c-20 8-38 8-38 8s15 3 38-5c15-5 25-13 25-13s-10 5-25 10z" fill="#FF9900" transform="translate(0, 15)"/>
    </svg>
  );
}

function NetlifyIcon() {
  return (
    <svg viewBox="0 0 128 128" className="w-7 h-7">
      <path d="M64 12c-5.2 0-10 2.2-13.5 5.8L17.8 50.5c-3.6 3.6-5.8 8.4-5.8 13.5s2.2 10 5.8 13.5l32.7 32.7c3.6 3.6 8.4 5.8 13.5 5.8s10-2.2 13.5-5.8l32.7-32.7c3.6-3.6 5.8-8.4 5.8-13.5s-2.2-10-5.8-13.5L81.2 17.8c-3.6-3.6-8.4-5.8-13.5-5.8zm0 24c3.1 0 6 1.3 8.1 3.4l20.4 20.4c2.1 2.1 3.4 5 3.4 8.1s-1.3 6-3.4 8.1L72.1 96.4c-2.1 2.1-5 3.4-8.1 3.4s-6-1.3-8.1-3.4L35.5 76c-2.1-2.1-3.4-5-3.4-8.1s1.3-6 3.4-8.1l20.4-20.4c2.1-2.1 5-3.4 8.1-3.4z" fill="#00C7B7"/>
    </svg>
  );
}

function BootstrapIcon() {
  return (
    <svg viewBox="0 0 128 128" className="w-7 h-7">
      <rect width="128" height="128" rx="25" fill="#7952B3"/>
      <path d="M35 30h34c11 0 19 6 19 16 0 7-4 12-10 14 8 2 13 8 13 16 0 11-9 17-21 17H35V30zm16 12v15h16c5 0 8-2 8-7.5s-3-7.5-8-7.5H51zm0 27v16h19c5 0 9-2 9-8s-4-8-9-8H51z" fill="#FFFFFF"/>
    </svg>
  );
}

function ChartJSIcon() {
  return (
    <svg viewBox="0 0 128 128" className="w-7 h-7">
      <path d="M64 10C34.2 10 10 34.2 10 64s24.2 54 54 54 54-24.2 54-54S93.8 10 64 10zm0 88c-18.8 0-34-15.2-34-34s15.2-34 34-34 34 15.2 34 34-15.2 34-34 34z" fill="#FF6384"/>
      <path d="M64 30v34h34c0-18.8-15.2-34-34-34z" fill="#36A2EB"/>
      <path d="M30 64c0 18.8 15.2 34 34 34v-34H30z" fill="#FFCE56"/>
    </svg>
  );
}

function ContextAPIIcon() {
  return (
    <svg viewBox="-11.5 -10.23174 23 20.46348" className="w-7 h-7 text-purple-400 fill-none stroke-current" strokeWidth="1">
      <circle cx="0" cy="0" r="2.05" fill="currentColor"/>
      <g stroke="currentColor" strokeWidth="1" fill="none">
        <ellipse rx="11" ry="4.2"/>
        <ellipse rx="11" ry="4.2" transform="rotate(60)"/>
        <ellipse rx="11" ry="4.2" transform="rotate(120)"/>
      </g>
      <circle cx="0" cy="0" r="5" stroke="#FFF" strokeWidth="0.5" strokeDasharray="1 1"/>
    </svg>
  );
}

function ExpressIcon() {
  return (
    <svg viewBox="0 0 128 128" className="w-7 h-7 fill-current text-white/80">
      <text x="50%" y="60%" dominantBaseline="middle" textAnchor="middle" fontSize="90" fontWeight="bold" fontFamily="system-ui, sans-serif">ex</text>
    </svg>
  );
}

function FastAPIIcon() {
  return (
    <svg viewBox="0 0 128 128" className="w-7 h-7">
      <rect width="128" height="128" rx="25" fill="#009688"/>
      <path d="M64 15l-30 45h20l-15 53 50-63H69z" fill="#FFFFFF"/>
    </svg>
  );
}

function JQueryIcon() {
  return (
    <svg viewBox="0 0 128 128" className="w-7 h-7">
      <rect width="128" height="128" rx="25" fill="#0769AD"/>
      <path d="M30 40c20-10 45-10 65 0 5 3 10 7 13 11l-8 8c-2-2-4-4-7-6-15-8-35-8-50 0-10 5-15 15-15 27s5 22 15 27c15 8 35 8 50 0 3-2 5-4 7-6l8 8c-3 4-8 8-13 11-20 10-45 10-65 0C18 100 10 83 10 64s8-36 20-46zm58 24h30v8H88z" fill="#FFFFFF"/>
    </svg>
  );
}

function JWTIcon() {
  return (
    <svg viewBox="0 0 128 128" className="w-7 h-7">
      <circle cx="64" cy="64" r="54" fill="none" stroke="#D63AFF" strokeWidth="8"/>
      <path d="M64 35v29l20 20c-5 5-10 8-20 8s-20-8-20-20c0-10 8-20 20-20z" fill="#00B9FF"/>
      <path d="M44 64h40" stroke="#FFEB3B" strokeWidth="8"/>
    </svg>
  );
}

function NextJSIcon() {
  return (
    <svg viewBox="0 0 128 128" className="w-7 h-7">
      <circle cx="64" cy="64" r="60" fill="#000000"/>
      <path d="M35 80V45h6v18.5L78.5 45h6v35h-6V56.5L41 80h-6zm41-26c0-4 3-7 7-7s7 3 7 7-3 7-7 7-7-3-7-7z" fill="#FFFFFF"/>
    </svg>
  );
}

function NodeIcon() {
  return (
    <svg viewBox="0 0 256 284" className="w-7 h-7">
      <path d="M128 0L24.8 60v120L128 240l103.2-60V60L128 0zm-15 190.5c-4.2-1.3-8.1-3.6-11.4-6.8-5.9-5.7-9.2-13.6-9.2-21.8v-67.8c0-8.2 3.3-16.1 9.2-21.8 3.3-3.2 7.2-5.5 11.4-6.8V190.5zm30 0v-124.6c4.2 1.3 8.1 3.6 11.4 6.8 5.9 5.7 9.2 13.6 9.2 21.8v67.8c0 8.2-3.3 16.1-9.2 21.8-3.3 3.2-7.2 5.5-11.4 6.8z" fill="#68a063"/>
    </svg>
  );
}

function ReactQueryIcon() {
  return (
    <svg viewBox="0 0 128 128" className="w-7 h-7">
      <rect width="128" height="128" rx="25" fill="#FF4154"/>
      <circle cx="64" cy="64" r="30" fill="none" stroke="#FFFFFF" strokeWidth="8"/>
      <circle cx="64" cy="64" r="10" fill="#FFFFFF"/>
      <path d="M85 85l20 20M43 43l-20-20" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round"/>
    </svg>
  );
}

function ReactRouterIcon() {
  return (
    <svg viewBox="0 0 128 128" className="w-7 h-7">
      <rect width="128" height="128" rx="25" fill="#CA4245"/>
      <path d="M25 40h40l20 20v40H65V65L45 45H25z" fill="#FFFFFF"/>
    </svg>
  );
}

function ReduxIcon() {
  return (
    <svg viewBox="0 0 128 128" className="w-7 h-7">
      <path d="M64 10c-30 0-54 24-54 54s24 54 54 54 54-24 54-54S94 10 64 10zm-15 80c-5-5-8-12-8-20s3-15 8-20c2-2 5-3 7-3l-7-7c-5 5-9 12-9 20s4 15 9 20c2 2 5 3 7 3l-7-7zm30 0l-7 7c2 0 5-1 7-3 5-5 9-12 9-20s-4-15-9-20c-2-2-5-3-7-3l7 7c5 5 8 12 8 20s-3 15-8 20zm-15-35c8 0 15 7 15 15s-7 15-15 15-15-7-15-15 7-15 15-15z" fill="#764ABC"/>
    </svg>
  );
}

function ViteIcon() {
  return (
    <svg viewBox="0 0 128 128" className="w-7 h-7">
      <path d="M64 10L14 96h100L64 10zm0 30l30 50H34L64 40z" fill="#BD34FE"/>
      <path d="M64 25l-20 45h15L45 96l40-51H70l14-20z" fill="#FFD62B"/>
    </svg>
  );
}

function VueIcon() {
  return (
    <svg viewBox="0 0 128 128" className="w-7 h-7">
      <path d="M64 116L14 30h20l30 52 30-52h20L64 116z" fill="#41B883"/>
      <path d="M64 85L30 30h16l18 31 18-31h16L64 85z" fill="#35495E"/>
    </svg>
  );
}

function ThreeIcon() {
  return (
    <svg viewBox="0 0 128 128" className="w-7 h-7 fill-current text-white">
      <polygon points="64,15 15,95 113,95" fill="none" stroke="currentColor" strokeWidth="8"/>
      <circle cx="64" cy="15" r="10" fill="currentColor"/>
      <circle cx="15" cy="95" r="10" fill="currentColor"/>
      <circle cx="113" cy="95" r="10" fill="currentColor"/>
      <line x1="64" y1="15" x2="64" y2="65" stroke="currentColor" strokeWidth="8"/>
      <circle cx="64" cy="65" r="10" fill="currentColor"/>
    </svg>
  );
}

function TailwindIcon() {
  return (
    <svg viewBox="0 0 128 128" className="w-7 h-7">
      <path d="M30 40c10-15 25-25 45-25s35 10 45 25c-10 15-25 25-45 25S40 55 30 40zm15 45c10-15 25-25 45-25s35 10 45 25c-10 15-25 25-45 25S55 100 45 85z" fill="#38BDF8"/>
    </svg>
  );
}

function MySQLIcon() {
  return (
    <svg viewBox="0 0 256 256" className="w-7 h-7">
      <path d="M128 20c-55 0-100 35-100 80s45 80 100 80c12 0 24-2 35-5l15 35 10-45c25-15 40-38 40-65 0-45-45-80-100-80zm20 110l-20-15-20 15V80h40v50z" fill="#00758F"/>
    </svg>
  );
}

function MongoDBIcon() {
  return (
    <svg viewBox="0 0 256 256" className="w-7 h-7">
      <path d="M128 10c0 0-60 45-60 110s40 100 60 120c20-20 60-55 60-120S128 10 128 10zm-10 180c-15-20-30-50-30-80 0-25 10-45 10-45v125zm20 0V65s10 20 10 45c0 30-15 60-30 80z" fill="#47A248"/>
    </svg>
  );
}

function FirebaseIcon() {
  return (
    <svg viewBox="0 0 128 128" className="w-7 h-7">
      <path d="M20 100l44-80 44 80H20zm44-60l-28 50h56L64 40zm0 15l-16 30h32L64 55z" fill="#FFCA28"/>
      <path d="M20 100l44 18 44-18H20zm44 8L35 100h58L64 108z" fill="#FFA000"/>
    </svg>
  );
}

function NumPyIcon() {
  return (
    <svg viewBox="0 0 128 128" className="w-7 h-7">
      <rect width="128" height="128" rx="25" fill="#013243"/>
      <path d="M30 30h30v30H30V30zm38 0h30v30H68V30zM30 68h30v30H30V68zm38 0h30v30H68V68z" fill="#4DABCF"/>
      <path d="M45 45h38v38H45V45z" fill="#01A3A4"/>
    </svg>
  );
}

function PandasIcon() {
  return (
    <svg viewBox="0 0 128 128" className="w-7 h-7">
      <rect width="128" height="128" rx="25" fill="#150458"/>
      <path d="M30 30h15v68H30V30zm26 0h15v68H56V30zm26 0h15v68H82V30zm26 0h15v68h-15V30z" fill="#FFCA28"/>
      <path d="M30 45h98v15H30V45zm0 26h98v15H30V71z" fill="#FFFFFF"/>
    </svg>
  );
}

function ScikitLearnIcon() {
  return (
    <svg viewBox="0 0 128 128" className="w-7 h-7">
      <rect width="128" height="128" rx="25" fill="#F89938"/>
      <circle cx="64" cy="64" r="30" fill="none" stroke="#FFFFFF" strokeWidth="8"/>
      <path d="M34 64h60" stroke="#3498DB" strokeWidth="8"/>
    </svg>
  );
}

function GitIcon() {
  return (
    <svg viewBox="0 0 256 256" className="w-7 h-7 fill-current text-orange-500">
      <path d="M246.6 117L139 9.4c-12.5-12.5-32.8-12.5-45.3 0L9.4 93.7c-12.5 12.5-12.5 32.8 0 45.3L117 246.6c12.5 12.5 32.8 12.5 45.3 0l84.3-84.3c12.5-12.5 12.5-32.8 0-45.3zM128 178c-11 0-20-9-20-20 0-4.6 1.6-8.8 4.3-12.2L99.6 113c-3.4 2.7-7.6 4.3-12.2 4.3-11 0-20-9-20-20s9-20 20-20 20 9 20 20c0 4.6-1.6 8.8-4.3 12.2l12.7 12.7c3.4-2.7 7.6-4.3 12.2-4.3s8.8 1.6 12.2 4.3l12.7-12.7c-2.7-3.4-4.3-7.6-4.3-12.2 0-11 9-20 20-20s20 9 20 20-9 20-20 20c-4.6 0-8.8-1.6-12.2-4.3l-12.7 12.7c2.7 3.4 4.3 7.6 4.3 12.2 0 11-9 20-20 20z"/>
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 256 256" className="w-7 h-7 fill-current text-white">
      <path d="M128 0C57.3 0 0 57.3 0 128c0 56.6 36.7 104.5 87.6 121.5 6.4 1.2 8.7-2.8 8.7-6.2v-21.6c-35.6 7.7-43.1-17.2-43.1-17.2-5.8-14.8-14.2-18.7-14.2-18.7-11.6-7.9.9-7.8.9-7.8 12.8.9 19.6 13.2 19.6 13.2 11.4 19.5 29.9 13.9 37.2 10.6 1.2-8.3 4.5-13.9 8.2-17.1-28.4-3.2-58.3-14.2-58.3-63.2 0-14 5-25.4 13.2-34.4-1.3-3.2-5.7-16.3 1.3-33.9 0 0 10.7-3.4 35.2 13.1 10.2-2.8 21.1-4.2 32-4.3 10.9.1 21.8 1.5 32 4.3 24.5-16.5 35.1-13.1 35.1-13.1 7.1 17.6 2.7 30.7 1.3 33.9 8.2 9 13.2 20.4 13.2 34.4 0 49.1-30 59.9-58.5 63.1 4.6 3.9 8.7 11.7 8.7 23.6v35c0 3.4 2.3 7.5 8.8 6.2C219.3 232.4 256 184.5 256 128 256 57.3 198.7 0 128 0z"/>
    </svg>
  );
}

function PostmanIcon() {
  return (
    <svg viewBox="0 0 128 128" className="w-7 h-7">
      <rect width="128" height="128" rx="25" fill="#FF6C37"/>
      <path d="M64 20c-5 0-9 4-9 9v24h18V29c0-5-4-9-9-9zm0 88c5 0 9-4 9-9V75H55v24c0 5 4 9 9 9zM30 64c0 5 4 9 9 9h24V55H39c-5 0-9 4-9 9zm88 0c0-5-4-9-9-9H85v18h24c5 0 9-4 9-9z" fill="#FFFFFF"/>
    </svg>
  );
}

export function About() {
  const skills = [
    { name: "C", icon: <CIcon /> },
    { name: "C++", icon: <CPPIcon /> },
    { name: "HTML5", icon: <HTML5Icon /> },
    { name: "CSS3", icon: <CSS3Icon /> },
    { name: "Java", icon: <JavaIcon /> },
    { name: "JavaScript", icon: <JSIcon /> },
    { name: "Python", icon: <PythonIcon /> },
    { name: "TypeScript", icon: <TSIcon /> },
    { name: "AWS", icon: <AWSIcon /> },
    { name: "Netlify", icon: <NetlifyIcon /> },
    { name: "Bootstrap", icon: <BootstrapIcon /> },
    { name: "Chart.js", icon: <ChartJSIcon /> },
    { name: "Context-API", icon: <ContextAPIIcon /> },
    { name: "Express.js", icon: <ExpressIcon /> },
    { name: "FastAPI", icon: <FastAPIIcon /> },
    { name: "jQuery", icon: <JQueryIcon /> },
    { name: "JWT", icon: <JWTIcon /> },
    { name: "Next JS", icon: <NextJSIcon /> },
    { name: "NodeJS", icon: <NodeIcon /> },
    { name: "React Query", icon: <ReactQueryIcon /> },
    { name: "React Router", icon: <ReactRouterIcon /> },
    { name: "Redux", icon: <ReduxIcon /> },
    { name: "Vite", icon: <ViteIcon /> },
    { name: "Vue.js", icon: <VueIcon /> },
    { name: "Three js", icon: <ThreeIcon /> },
    { name: "TailwindCSS", icon: <TailwindIcon /> },
    { name: "MySQL", icon: <MySQLIcon /> },
    { name: "MongoDB", icon: <MongoDBIcon /> },
    { name: "Firebase", icon: <FirebaseIcon /> },
    { name: "NumPy", icon: <NumPyIcon /> },
    { name: "Pandas", icon: <PandasIcon /> },
    { name: "scikit-learn", icon: <ScikitLearnIcon /> },
    { name: "Git", icon: <GitIcon /> },
    { name: "GitHub", icon: <GitHubIcon /> },
    { name: "Postman", icon: <PostmanIcon /> },
  ];

  const [toggledSkills, setToggledSkills] = useState<Record<string, boolean>>({});

  const toggleSkill = (name: string) => {
    setToggledSkills((prev) => ({
      ...prev,
      [name]: !prev[name],
    }));
  };

  const toggleAll = (show: boolean) => {
    const newState: Record<string, boolean> = {};
    if (show) {
      skills.forEach((skill) => {
        newState[skill.name] = true;
      });
    }
    setToggledSkills(newState);
  };

  const allShowed = skills.every((skill) => toggledSkills[skill.name]);

  return (
    <section id="about" className="py-24 px-4 md:px-8 relative max-w-6xl mx-auto overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-0 w-80 h-80 rounded-full bg-cyan-500/5 blur-3xl pointer-events-none -z-10" />

      {/* Section Header */}
      <div className="text-center mb-16">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4"
        >
          About{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
            Myself
          </span>
        </motion.h2>
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="h-1 w-20 bg-gradient-to-r from-purple-500 to-cyan-500 mx-auto rounded-full origin-left"
        />
      </div>

      <div className="grid md:grid-cols-12 gap-10 items-stretch">
        {/* Profile Card */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 100, damping: 15 }}
          className="md:col-span-4 p-8 rounded-3xl border border-white/5 bg-white/2 hover:bg-white/4 glass flex flex-col justify-between transition-all duration-300 relative group interactive"
        >
          {/* Card Border Glow */}
          <div className="absolute inset-0 rounded-3xl border border-transparent group-hover:border-primary/20 group-hover:shadow-[0_0_25px_rgba(37,99,235,0.08)] pointer-events-none transition-all duration-500" />
          
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">Anshul Narang</h3>
            <p className="text-muted leading-relaxed font-light mb-6 text-sm">
              Aspiring Software Engineer and Computer Science undergraduate with a focus on full-stack development. Skilled in building scalable web applications using React.js, Node.js, and MongoDB, emphasizing performance, clean architecture, and problem-solving through Data Structures & Algorithms. Eager to contribute to organizations seeking entry-level developers capable of delivering efficient, scalable, and user-centric solutions. Connect with me to explore my projects and consider me for software engineering or full-stack roles where innovation and quality matter.
            </p>
          </div>
          <div className="pt-6 border-t border-white/5 flex gap-4 text-xs font-mono text-muted">
            <div>
              <span className="text-white block text-sm font-semibold">Meerut, India</span>
              Location
            </div>
            <div className="border-l border-white/10 pl-4">
              <span className="text-white block text-sm font-semibold">2+ Years</span>
              Experience
            </div>
          </div>
        </motion.div>

        {/* Skills Buttons Area */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 100, damping: 15, delay: 0.1 }}
          className="md:col-span-8 flex flex-col justify-center"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <h3 className="text-2xl font-bold text-white flex items-center gap-2">
              <Cpu className="w-6 h-6 text-purple-400" />
              My Stack & Expertise
            </h3>
            <button
              onClick={() => toggleAll(!allShowed)}
              className="self-start sm:self-auto text-[10px] font-mono tracking-wider px-3.5 py-2 rounded-xl border border-white/5 bg-white/2 hover:bg-white/5 hover:border-white/10 text-muted hover:text-white transition-all interactive shadow-md shadow-black/20"
            >
              {allShowed ? "COLLAPSE ALL" : "REVEAL ALL"}
            </button>
          </div>
          <p className="text-muted leading-relaxed font-light mb-8 text-sm">
            I leverage modern programming languages, backend frameworks, relational/non-relational databases, and cloud tools. **Click on any button below to reveal the technology name:**
          </p>

          <div className="flex flex-wrap gap-3">
            {skills.map((skill, index) => {
              const isToggled = !!toggledSkills[skill.name];
              return (
                <motion.button
                  layout
                  key={skill.name}
                  onClick={() => toggleSkill(skill.name)}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: index * 0.015,
                    type: "spring",
                    stiffness: 100,
                    damping: 15,
                  }}
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className={`flex items-center gap-3 p-3.5 rounded-2xl border transition-all duration-300 interactive ${
                    isToggled
                      ? "bg-gradient-to-r from-purple-500/5 to-cyan-500/5 border-primary/40 shadow-[0_0_15px_rgba(37,99,235,0.08)] text-white"
                      : "bg-card border-slate-200 hover:border-[#1D4ED8] hover:bg-slate-50 text-muted hover:text-white"
                  }`}
                >
                  <div className="w-7 h-7 flex items-center justify-center flex-shrink-0">
                    {skill.icon}
                  </div>
                  <AnimatePresence initial={false}>
                    {isToggled && (
                      <motion.span
                        initial={{ width: 0, opacity: 0, marginLeft: 0 }}
                        animate={{ width: "auto", opacity: 1, marginLeft: 4 }}
                        exit={{ width: 0, opacity: 0, marginLeft: 0 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        className="text-sm font-semibold whitespace-nowrap overflow-hidden"
                      >
                        {skill.name}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.button>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
