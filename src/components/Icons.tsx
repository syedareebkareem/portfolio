import React from "react";

export function BrandLogo({ className = "h-7 w-10" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 54 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* S */}
      <path
        d="M14.5 9.2C14.5 7.2 12.6 6 10.1 6C7.5 6 5.6 7.3 5.6 9.3C5.6 11.4 7.4 12.2 10.3 12.9C13.6 13.7 15.8 14.9 15.8 18.2C15.8 21.5 13.1 23.4 9.7 23.4C6.3 23.4 4.1 21.6 3.7 18.8H7.2C7.6 19.9 8.5 20.5 9.8 20.5C11.4 20.5 12.3 19.7 12.3 18.5C12.3 17.2 11.2 16.6 8.5 15.9C5.1 15.1 2.2 13.8 2.2 9.6C2.2 5.9 5.5 3.2 10 3.2C14.3 3.2 17.3 5.4 17.8 9.2H14.5Z"
        fill="#1E73D8"
      />
      {/* A */}
      <path
        d="M18.2 23.2L24.5 3.5H28.5L34.8 23.2H31L29.6 18.6H23.4L22 23.2H18.2ZM24.3 15.6H28.7L26.5 8.1L24.3 15.6Z"
        fill="#1966C4"
      />
      {/* K */}
      <path
        d="M37 3.5H40.6V12.5L47.5 3.5H52L44.2 13.1L52.4 23.2H47.7L40.6 14.1V23.2H37V3.5Z"
        fill="#124E9E"
      />
    </svg>
  );
}

export function ProjectBannerIcon({
  type,
}: {
  type: "shield" | "crochet" | "laptop";
}) {
  if (type === "shield") {
    return (
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-14 w-14"
        aria-hidden="true"
      >
        <path
          d="M32 10L14 17.5V31C14 42.8 21.7 52.8 32 56C42.3 52.8 50 42.8 50 31V17.5L32 10Z"
          stroke="#7CB8FF"
          strokeWidth="2.6"
          strokeLinejoin="round"
          fill="rgba(124, 184, 255, 0.12)"
        />
        <path d="M28.5 26.5L38.5 32.5L28.5 38.5V26.5Z" fill="#99CAFF" />
      </svg>
    );
  }

  if (type === "crochet") {
    return (
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-14 w-14"
        aria-hidden="true"
      >
        {/* Yarn ball + crochet hook icon for Girah */}
        <circle
          cx="30"
          cy="34"
          r="16"
          stroke="#7CB8FF"
          strokeWidth="2.6"
          fill="rgba(124, 184, 255, 0.12)"
        />
        <path
          d="M17.5 26.5C24 23.5 34.5 25.5 42.5 32.5M15.5 35.5C23 32.5 34 35.5 41.5 43M23 20C28 28 29 39 24.5 48.5"
          stroke="#99CAFF"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M41 21L52 10M52 10C53.5 8.5 55.5 10.2 54.2 12.2L51.5 14"
          stroke="#A8D3FF"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 72 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-14 w-16"
      aria-hidden="true"
    >
      <rect
        x="12"
        y="10"
        width="48"
        height="30"
        rx="3.5"
        stroke="#7CB8FF"
        strokeWidth="2.6"
        fill="rgba(124, 184, 255, 0.10)"
      />
      <path d="M6 43H66L62 47H10L6 43Z" fill="#7CB8FF" fillOpacity="0.85" />
      <path
        d="M28 21L23 25L28 29M44 21L49 25L44 29M38.5 19.5L33.5 30.5"
        stroke="#A8D3FF"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SkillBrandIcon({
  iconKey,
}: {
  iconKey:
    | "python"
    | "pytorch"
    | "tensorflow"
    | "cpp"
    | "opencv"
    | "numpy"
    | "pandas"
    | "sql";
}) {
  switch (iconKey) {
    case "python":
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden="true">
          <path
            d="M15.9 4C10.9 4 11.2 6.2 11.2 6.2V8.6H16.1V9.4H9.3C9.3 9.4 6 9 6 14C6 19 8.9 18.8 8.9 18.8H10.7V16.4C10.7 16.4 10.6 13.5 13.6 13.5H18.4C18.4 13.5 21.1 13.5 21.1 10.9V6.6C21.1 6.6 21.5 4 15.9 4ZM13.3 5.5C13.8 5.5 14.2 5.9 14.2 6.4C14.2 6.9 13.8 7.3 13.3 7.3C12.8 7.3 12.4 6.9 12.4 6.4C12.4 5.9 12.8 5.5 13.3 5.5Z"
            fill="#3776AB"
          />
          <path
            d="M16.1 28C21.1 28 20.8 25.8 20.8 25.8V23.4H15.9V22.6H22.7C22.7 22.6 26 23 26 18C26 13 23.1 13.2 23.1 13.2H21.3V15.6C21.3 15.6 21.4 18.5 18.4 18.5H13.6C13.6 18.5 10.9 18.5 10.9 21.1V25.4C10.9 25.4 10.5 28 16.1 28ZM18.7 26.5C18.2 26.5 17.8 26.1 17.8 25.6C17.8 25.1 18.2 24.7 18.7 24.7C19.2 24.7 19.6 25.1 19.6 25.6C19.6 26.1 19.2 26.5 18.7 26.5Z"
            fill="#FFD43B"
          />
        </svg>
      );
    case "pytorch":
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden="true">
          <path
            d="M21.8 10.4L19.7 12.5C21.9 14.7 21.9 18.3 19.7 20.5C17.5 22.7 13.9 22.7 11.7 20.5C9.5 18.3 9.5 14.7 11.7 12.5L15.7 8.5V4.3L9.6 10.4C6.2 13.8 6.2 19.3 9.6 22.7C13 26.1 18.5 26.1 21.9 22.7C25.3 19.3 25.3 13.8 21.8 10.4Z"
            fill="#EE4C2C"
          />
          <circle cx="19.1" cy="8.1" r="1.6" fill="#EE4C2C" />
        </svg>
      );
    case "tensorflow":
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden="true">
          <path
            d="M16.6 5L26 10.4V15.5L20.3 12.2V14.7L23.1 16.3V20.5L20.3 18.9V25.5L16.6 27.6V5Z"
            fill="#FF6F00"
          />
          <path
            d="M15.4 5L6 10.4V15.5L11.7 12.2V25.5L15.4 27.6V5Z"
            fill="#FFA800"
          />
        </svg>
      );
    case "cpp":
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden="true">
          <path
            d="M16 4L26.5 10V22L16 28L5.5 22V10L16 4Z"
            fill="#00599C"
          />
          <path
            d="M16 4L26.5 10V22L16 28V4Z"
            fill="#004482"
            fillOpacity="0.45"
          />
          <path
            d="M16.2 19.6C14.2 19.6 12.6 18 12.6 16C12.6 14 14.2 12.4 16.2 12.4C17.6 12.4 18.8 13.2 19.4 14.3L17.4 15.4C17.1 14.9 16.7 14.6 16.2 14.6C15.3 14.6 14.7 15.2 14.7 16C14.7 16.8 15.3 17.4 16.2 17.4C16.7 17.4 17.1 17.1 17.4 16.6L19.4 17.7C18.8 18.8 17.6 19.6 16.2 19.6Z"
            fill="white"
          />
          <path
            d="M21 15.3H22.2V14.1H23V15.3H24.2V16.1H23V17.3H22.2V16.1H21V15.3ZM24.9 15.3H26.1V14.1H26.9V15.3H28.1V16.1H26.9V17.3H26.1V16.1H24.9V15.3Z"
            fill="white"
          />
        </svg>
      );
    case "opencv":
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden="true">
          <circle
            cx="16"
            cy="10.3"
            r="4.3"
            stroke="#FF3D2E"
            strokeWidth="2.6"
            fill="none"
            strokeDasharray="20 8"
            strokeDashoffset="3"
          />
          <circle
            cx="10.4"
            cy="20.4"
            r="4.3"
            stroke="#22C55E"
            strokeWidth="2.6"
            fill="none"
            strokeDasharray="20 8"
            strokeDashoffset="-3"
          />
          <circle
            cx="21.6"
            cy="20.4"
            r="4.3"
            stroke="#2563EB"
            strokeWidth="2.6"
            fill="none"
            strokeDasharray="20 8"
            strokeDashoffset="14"
          />
        </svg>
      );
    case "numpy":
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden="true">
          <path d="M16 4.5L26 9.8L16 15.1L6 9.8L16 4.5Z" fill="#4DABCF" />
          <path d="M6 9.8L16 15.1V27.5L6 22.2V9.8Z" fill="#4D77CF" />
          <path d="M26 9.8L16 15.1V27.5L26 22.2V9.8Z" fill="#3B5BA9" />
          <path
            d="M9 14.5V21.5L11.2 22.7V17.7L13.5 23.9L15.3 24.8V17.8L13.1 16.6V21.2L10.8 15.4L9 14.5Z"
            fill="white"
          />
        </svg>
      );
    case "pandas":
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden="true">
          <rect x="9" y="6" width="3" height="9" rx="1" fill="#150458" />
          <rect x="9" y="21" width="3" height="5" rx="1" fill="#150458" />
          <rect x="9" y="16.5" width="3" height="3" rx="1" fill="#FFCA00" />
          <rect x="14.5" y="11" width="3" height="15" rx="1" fill="#150458" />
          <rect x="20" y="6" width="3" height="5" rx="1" fill="#150458" />
          <rect x="20" y="17" width="3" height="9" rx="1" fill="#150458" />
          <rect x="20" y="12.5" width="3" height="3" rx="1" fill="#E70488" />
        </svg>
      );
    case "sql":
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden="true">
          <ellipse cx="16" cy="8.5" rx="8.5" ry="3.2" fill="#2575E8" />
          <path
            d="M7.5 11.2V15.4C7.5 17.2 11.3 18.6 16 18.6C20.7 18.6 24.5 17.2 24.5 15.4V11.2C22.6 12.6 19.5 13.4 16 13.4C12.5 13.4 9.4 12.6 7.5 11.2Z"
            fill="#1D62C8"
          />
          <path
            d="M7.5 17.6V22.4C7.5 24.2 11.3 25.6 16 25.6C20.7 25.6 24.5 24.2 24.5 22.4V17.6C22.6 19 19.5 19.8 16 19.8C12.5 19.8 9.4 19 7.5 17.6Z"
            fill="#154D9E"
          />
        </svg>
      );
  }
}

export function GitHubIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

export function LinkedInIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#0A66C2"
        d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19Z"
      />
      <path
        fill="#FFFFFF"
        d="M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5ZM6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56ZM8.27 18.5V10.13H5.5V18.5H8.27Z"
      />
    </svg>
  );
}

export function GmailIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#4285F4"
        d="M22 6.25V17.75C22 18.44 21.44 19 20.75 19H18V9.9L12 14.4L6 9.9V19H3.25C2.56 19 2 18.44 2 17.75V6.25C2 5.21 3.19 4.62 4.02 5.24L12 11.22L19.98 5.24C20.81 4.62 22 5.21 22 6.25Z"
      />
      <path
        fill="#34A853"
        d="M18 19H20.75C21.44 19 22 18.44 22 17.75V9.25L18 12.25V19Z"
      />
      <path
        fill="#FBBC05"
        d="M18 9.9L22 6.9V6.25C22 5.21 20.81 4.62 19.98 5.24L18 6.72V9.9Z"
      />
      <path
        fill="#EA4335"
        d="M6 9.9V6.72L4.02 5.24C3.19 4.62 2 5.21 2 6.25V6.9L6 9.9ZM6 9.9L12 14.4L18 9.9V6.72L12 11.22L6 6.72V9.9Z"
      />
      <path
        fill="#C5221F"
        d="M2 6.9V17.75C2 18.44 2.56 19 3.25 19H6V9.9L2 6.9Z"
      />
    </svg>
  );
}

export function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.04 14.69 2 12.04 2M12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.15 12.04 20.15C10.56 20.15 9.11 19.76 7.85 19L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 14.98 3.8 13.47 3.8 11.91C3.81 7.37 7.5 3.67 12.05 3.67M8.53 7.33C8.37 7.33 8.1 7.39 7.87 7.64C7.65 7.89 7 8.5 7 9.71C7 10.93 7.89 12.1 8 12.27C8.14 12.44 9.76 14.94 12.25 16C12.84 16.27 13.3 16.42 13.66 16.53C14.25 16.72 14.79 16.69 15.22 16.63C15.7 16.56 16.69 16.03 16.89 15.45C17.1 14.87 17.1 14.38 17.04 14.27C16.97 14.17 16.81 14.11 16.56 13.98C16.31 13.86 15.09 13.26 14.87 13.18C14.64 13.1 14.48 13.06 14.31 13.3C14.15 13.55 13.67 14.11 13.53 14.27C13.38 14.44 13.24 14.46 13 14.34C12.74 14.21 11.94 13.95 11 13.11C10.26 12.45 9.77 11.64 9.62 11.39C9.48 11.15 9.61 11.01 9.73 10.89C9.84 10.78 9.98 10.6 10.1 10.45C10.23 10.31 10.27 10.2 10.35 10.04C10.43 9.87 10.39 9.73 10.33 9.61C10.27 9.5 9.77 8.26 9.56 7.77C9.36 7.29 9.16 7.35 9 7.34C8.86 7.34 8.7 7.33 8.53 7.33Z" />
    </svg>
  );
}
