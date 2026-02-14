/**
 * Test script for language stats SVG card generation
 * Run with: node sandbox/test-languages-svg.js
 *
 * This will generate SVG files that you can open in a browser
 */

import { writeFileSync } from "fs";
import { fetchLanguageStats, getTopLanguages } from "../dist/lib/languages.js";
import { generateCard, themes, escapeXml } from "../dist/lib/card.js";

async function testLanguagesSVG() {
  console.log("Testing Language Stats SVG Generation\n");
  console.log("=".repeat(50));

  const username = process.argv[2] || "torvalds";
  const theme = process.argv[3] || "default";
  const count = parseInt(process.argv[4]) || 5;
  const exclude = process.argv[5] || "";
  const token = process.env.GITHUB_TOKEN;

  console.log(`\nGenerating language stats card for: ${username}`);
  console.log(`Theme: ${theme}`);
  console.log(`Languages to show: ${count}`);
  if (exclude) {
    console.log(`Excluding: ${exclude}`);
  }

  try {
    console.log("\nFetching language stats...");
    const stats = await fetchLanguageStats(username, token, exclude);
    const topLanguages = getTopLanguages(stats, count);

    if (topLanguages.length === 0) {
      throw new Error("No languages found");
    }

    console.log("Generating SVG card...");
    const colors = themes[theme];

    // Generate language bars
    const languageBars = topLanguages
      .map((lang, index) => {
        const yOffset = 60 + index * 40;
        const barWidth = (lang.percent / 100) * 300;

        return `
        <g class="stagger" style="animation-delay: ${index * 150}ms" transform="translate(25, ${yOffset})">
          <text class="stat" y="0">${escapeXml(lang.name)}</text>
          <text class="stat" x="380" y="0">${lang.percent.toFixed(1)}%</text>
          <rect x="0" y="5" width="300" height="8" fill="${colors.border}" rx="4"/>
          <rect x="0" y="5" width="${barWidth}" height="8" fill="${colors.icon}" rx="4"/>
        </g>
      `;
      })
      .join("");

    const cardHeight = 100 + topLanguages.length * 40;

    const svg = generateCard(languageBars, {
      title: "Most Used Languages",
      width: 450,
      height: cardHeight,
      theme: theme,
      hideBorder: false,
    });

    const filename = `sandbox/output-${username}-languages-${theme}.svg`;
    writeFileSync(filename, svg);

    console.log(`\n✅ Success! SVG saved to: ${filename}`);
    console.log("Open this file in a browser to view the badge\n");
  } catch (error) {
    console.error("\n❌ Error:", error.message);
    process.exit(1);
  }
}

testLanguagesSVG();
