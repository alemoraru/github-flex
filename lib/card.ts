/**
 * Color themes for the badges
 */
export const themes = {
  default: {
    bg: "#ffffff",
    title: "#2f80ed",
    text: "#434d58",
    icon: "#4c71f2",
    border: "#e4e2e2",
  },
  dark: {
    bg: "#151515",
    title: "#fff",
    text: "#9f9f9f",
    icon: "#79ff97",
    border: "#404040",
  },
  radical: {
    bg: "#141321",
    title: "#fe428e",
    text: "#a9fef7",
    icon: "#f8d847",
    border: "#fe428e",
  },
  merko: {
    bg: "#0a0f0d",
    title: "#abd200",
    text: "#68b587",
    icon: "#b7d364",
    border: "#abd200",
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
  const border = hideBorder ? "" : `stroke="${colors.border}" stroke-width="1"`;

  return `
    <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"
         xmlns="http://www.w3.org/2000/svg" role="img">
      <title>${escapeXml(title)}</title>
      <defs>
        <style>
          .header { font: 600 18px 'Segoe UI', Ubuntu, Sans-Serif; fill: ${colors.title}; }
          .stat { font: 400 14px 'Segoe UI', Ubuntu, Sans-Serif; fill: ${colors.text}; }
          .stagger { opacity: 0; animation: fadeInAnimation 0.3s ease-in-out forwards; }
          @keyframes fadeInAnimation {
            from { opacity: 0; }
            to { opacity: 1; }
          }
        </style>
      </defs>
      
      <rect x="0.5" y="0.5" rx="${borderRadius}" height="99%" width="99%" 
            fill="${colors.bg}" ${border}/>

      <g transform="translate(25, 35)">
        <text class="header" y="0">${escapeXml(title)}</text>
      </g>
      
      ${content}
    </svg>
  `;
}

/**
 * Generates a stat item for the card
 */
export function generateStatItem(
  label: string,
  value: string | number,
  index: number,
  bold = true,
): string {
  const yOffset = 60 + index * 25;
  const valueWeight = bold ? "600" : "400";

  return `
    <g class="stagger" style="animation-delay: ${index * 150}ms" transform="translate(25, ${yOffset})">
      <text class="stat" y="0">
        <tspan>${label}:</tspan>
        <tspan font-weight="${valueWeight}" x="160">${value}</tspan>
      </text>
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
    .replace(/>/g, "&gt;")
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
