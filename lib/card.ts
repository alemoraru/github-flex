/**
 * Color themes for the badges - Playful and vibrant
 */
export const themes = {
  default: {
    bg: "#fffef9",
    title: "#ff6b6b",
    text: "#5f6368",
    icon: "#4ecdc4",
    border: "#ff6b6b",
  },
  dark: {
    bg: "#1a1a2e",
    title: "#f4d35e",
    text: "#e8e8e8",
    icon: "#95e1d3",
    border: "#f4d35e",
  },
  radical: {
    bg: "#141321",
    title: "#ff6bcb",
    text: "#a9fef7",
    icon: "#ffd93d",
    border: "#ff6bcb",
  },
  merko: {
    bg: "#0f1c14",
    title: "#c1ff72",
    text: "#68b587",
    icon: "#ffeb3b",
    border: "#c1ff72",
  },
  gruvbox: {
    bg: "#282828",
    title: "#fabd2f",
    text: "#8ec07c",
    icon: "#fe8019",
    border: "#fabd2f",
  },
  tokyonight: {
    bg: "#1a1b27",
    title: "#70a5fd",
    text: "#38bdae",
    icon: "#bf91f3",
    border: "#70a5fd",
  },
  bubblegum: {
    bg: "#fff0f5",
    title: "#ff1493",
    text: "#8b4789",
    icon: "#ff69b4",
    border: "#ff69b4",
  },
  ocean: {
    bg: "#e0f7ff",
    title: "#0077be",
    text: "#2c5f7c",
    icon: "#00d4ff",
    border: "#00a8e8",
  },
};

export type ThemeName = keyof typeof themes;

export interface CardOptions {
  title: string;
  width?: number;
  height?: number;
  theme?: ThemeName;
  borderRadius?: number;
  hideBorder?: boolean;
}

/**
 * Generates an SVG card wrapper
 */
export function generateCard(content: string, options: CardOptions): string {
  const {
    title,
    width = 500,
    height = 200,
    theme = "default",
    borderRadius = 4.5,
    hideBorder = false,
  } = options;

  const colors = themes[theme];

  // Hand-drawn sketch effect using SVG filter
  const sketchFilter = `
    <filter id="sketch">
      <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="3" result="noise"/>
      <feDisplacementMap in="SourceGraphic" in2="noise" scale="2" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  `;

  return `
    <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"
         xmlns="http://www.w3.org/2000/svg" role="img">
      <title>${escapeXml(title)}</title>
      <defs>
        <style>
          @import url('https://fonts.googleapis.com/css2?family=Indie+Flower&amp;family=Permanent+Marker&amp;display=swap');

          .header {
            font: 700 22px 'Permanent Marker', 'Comic Sans MS', cursive;
            fill: ${colors.title};
          }
          .stat {
            font: 400 14px 'Indie Flower', 'Comic Sans MS', cursive;
            fill: ${colors.text};
          }
          .stat-label {
            font: 400 13px 'Indie Flower', 'Comic Sans MS', cursive;
            fill: ${colors.text};
          }
          .stat-value {
            font: 700 16px 'Indie Flower', 'Comic Sans MS', cursive;
            fill: ${colors.title};
          }
          .stagger {
            opacity: 0;
            animation: fadeInAnimation 0.4s ease-in-out forwards;
          }
          @keyframes fadeInAnimation {
            from {
              opacity: 0;
              transform: translateY(-5px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        </style>
        ${sketchFilter}
      </defs>

      <!-- Hand-drawn style background -->
      ${
        hideBorder
          ? `<rect x="0" y="0" width="100%" height="100%" fill="${colors.bg}" rx="${borderRadius}"/>`
          : `
      <path d="M ${borderRadius} 1
               L ${width - borderRadius} 1
               Q ${width - 2} 1 ${width - 2} ${borderRadius}
               L ${width - 2} ${height - borderRadius}
               Q ${width - 1} ${height - 2} ${width - borderRadius} ${height - 2}
               L ${borderRadius} ${height - 2}
               Q 2 ${height - 1} 2 ${height - borderRadius}
               L 2 ${borderRadius}
               Q 1 2 ${borderRadius} 1 Z"
            fill="${colors.bg}"
            stroke="${colors.border}"
            stroke-width="2.5"
            filter="url(#sketch)"/>
      `
      }

      <!-- Title with playful rotation -->
      <g transform="translate(25, 30) rotate(-1)">
        <text class="header" y="0">${escapeXml(title)}</text>
        <!-- Underline doodle -->
        <path d="M 0 8 Q 50 10, 100 8 T 200 8"
              stroke="${colors.title}"
              stroke-width="2"
              fill="none"
              opacity="0.5"/>
      </g>

      <!-- Stats container -->
      <g>
        ${content}
      </g>
    </svg>
  `;
}

/**
 * Generates a stat item for the card with a playful card-style layout
 * FIXED VERSION - Nested transforms properly
 */
export function generateStatItem(
  label: string,
  value: string | number,
  index: number,
  bold = true,
): string {
  // Arrange stats in a 2-column grid layout with playful rotations
  const col = index % 2;
  const row = Math.floor(index / 2);

  const xOffset = 20 + col * 240;
  const yOffset = 55 + row * 60;

  // Playful rotations alternating between slight angles
  const rotations = [-1.5, 1.2, 0.8, -1, 1.5];
  const rotation = rotations[index % rotations.length];

  // Decorative shapes/doodles for visual interest
  const doodles = [
    `<circle cx="10" cy="10" r="3" opacity="0.3"/>`,
    `<path d="M 8 10 L 12 10 M 10 8 L 10 12" stroke-width="1.5" opacity="0.3"/>`,
    `<rect x="8" y="8" width="4" height="4" fill="none" stroke-width="1.5" opacity="0.3"/>`,
    `<polygon points="10,7 12,11 8,11" opacity="0.3"/>`,
    `<path d="M 9 8 Q 10 10, 11 8" stroke-width="1.5" fill="none" opacity="0.3"/>`,
  ];

  return `
    <g class="stagger" style="animation-delay: ${index * 100}ms">
      <g transform="translate(${xOffset}, ${yOffset}) rotate(${rotation})">
        <!-- Stat card background with hand-drawn feel -->
        <rect x="0" y="0" width="220" height="45" rx="8" ry="8"
              fill="rgba(255,255,255,0.05)"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-dasharray="3,3"
              opacity="0.4"/>

        <!-- Decorative doodle -->
        <g opacity="0.5" fill="currentColor" stroke="currentColor">
          ${doodles[index % doodles.length]}
        </g>

        <!-- Stat label -->
        <text class="stat-label" x="20" y="20">${escapeXml(label)}</text>

        <!-- Stat value -->
        <text class="stat-value" x="20" y="36">${escapeXml(String(value))}</text>
      </g>
    </g>
  `;
}

/**
 * Generates a language stat item with playful card styling
 */
export function generateLanguageItem(
  name: string,
  percent: number,
  index: number,
  color: string,
  borderColor: string,
): string {
  const yOffset = 55 + index * 50;
  const barWidth = (percent / 100) * 360;

  return `
    <g class="stagger" style="animation-delay: ${index * 100}ms">
      <g transform="translate(20, ${yOffset})">
        <!-- Language card background -->
        <rect x="0" y="0" width="410" height="40" rx="8" ry="8"
              fill="rgba(255,255,255,0.03)"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-dasharray="3,3"
              opacity="0.3"/>

        <!-- Language name and percentage -->
        <text class="stat-label" x="15" y="16">${escapeXml(name)}</text>
        <text class="stat-value" x="385" y="16" text-anchor="end">${percent.toFixed(1)}%</text>

        <!-- Progress bar background -->
        <rect x="15" y="22" width="380" height="10" rx="5" ry="5"
              fill="none"
              stroke="${borderColor}"
              stroke-width="1"
              opacity="0.3"/>

        <!-- Progress bar fill with sketch effect -->
        <rect x="15" y="22" width="${barWidth}" height="10" rx="5" ry="5"
              fill="${color}"
              opacity="0.8"
              filter="url(#sketch)"/>
      </g>
    </g>
  `;
}

/**
 * Escapes text for safe use in SVG
 */
export function escapeXml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/</g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

/**
 * Generates an icon
 */
export function generateIcon(iconName: string, color: string): string {
  const icons: Record<string, string> = {
    star: `<path fill="${color}" d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>`,
    fork: `<path fill="${color}" d="M6 2a2 2 0 100 4 2 2 0 000-4zM2 4a4 4 0 114.5 3.969V9.5a1.5 1.5 0 003 0V6.969A4.002 4.002 0 0118 4a4 4 0 01-7.5 3.969V12.5a3.5 3.5 0 01-7 0V7.969A4.002 4.002 0 012 4z"/>`,
  };

  return icons[iconName] || "";
}
