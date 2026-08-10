import * as THREE from "three";

const CODE_LINES = [
  "const build = async () => {",
  "  const app = createApp();",
  "  await app.deploy('aws');",
  "  return app.status;",
  "};",
  "",
  "export function useAuth() {",
  "  const [user] = useState();",
  "  return { user, signIn };",
  "}",
  "",
  "class ApiService {",
  "  get('/v1/reports')",
  "  post('/v1/users')",
  "}",
];

/**
 * Procedurally draws a fake "code editor" panel onto a canvas and
 * returns it as a Three.js texture — avoids shipping raster screenshots
 * while still giving the hero scene a believable developer aesthetic.
 */
export function createCodeTexture(accent = "#7c5cff"): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 384;
  const ctx = canvas.getContext("2d")!;

  // background
  const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
  grad.addColorStop(0, "#0d0d18");
  grad.addColorStop(1, "#111124");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // top bar
  ctx.fillStyle = "rgba(255,255,255,0.06)";
  ctx.fillRect(0, 0, canvas.width, 34);
  const dotColors = ["#ff5f56", "#ffbd2e", "#27c93f"];
  dotColors.forEach((c, i) => {
    ctx.beginPath();
    ctx.fillStyle = c;
    ctx.arc(24 + i * 22, 17, 6, 0, Math.PI * 2);
    ctx.fill();
  });

  // code lines
  ctx.font = "16px 'JetBrains Mono', monospace";
  let y = 66;
  CODE_LINES.forEach((line, i) => {
    const indentMatch = line.match(/^\s*/);
    const indent = indentMatch ? indentMatch[0].length : 0;
    ctx.fillStyle =
      i % 4 === 0 ? accent : i % 5 === 0 ? "#22d3ee" : "rgba(230,230,245,0.75)";
    ctx.fillText(line.trim(), 24 + indent * 7, y);
    y += 22;
  });

  // glow accent line
  ctx.fillStyle = accent;
  ctx.globalAlpha = 0.5;
  ctx.fillRect(0, canvas.height - 4, canvas.width, 4);
  ctx.globalAlpha = 1;

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}
