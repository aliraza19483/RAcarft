import * as THREE from "three";

/**
 * Creates a rounded, softly beveled 3D box using ExtrudeGeometry
 * so cushions, armrests, and tabletops look plush and tailored instead of sharp cubes.
 */
export function createRoundedBoxGeometry(
  width: number,
  height: number,
  depth: number,
  radius = 0.05,
  bevel = 0.025
): THREE.ExtrudeGeometry {
  const w = Math.max(0.02, width - bevel * 2);
  const h = Math.max(0.02, height - bevel * 2);
  const r = Math.min(radius, w / 2, h / 2);

  const shape = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;

  shape.moveTo(x + r, y);
  shape.lineTo(x + w - r, y);
  shape.quadraticCurveTo(x + w, y, x + w, y + r);
  shape.lineTo(x + w, y + h - r);
  shape.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  shape.lineTo(x + r, y + h);
  shape.quadraticCurveTo(x, y + h, x, y + h - r);
  shape.lineTo(x, y + r);
  shape.quadraticCurveTo(x, y, x + r, y);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: Math.max(0.02, depth - bevel * 2),
    bevelEnabled: true,
    bevelSegments: 4,
    steps: 1,
    bevelSize: bevel,
    bevelThickness: bevel,
  });
  geo.center();
  return geo;
}

/**
 * Creates a subtle procedural surface bump texture (fabric weave or fine wood grain)
 */
export function createSurfaceBumpTexture(kind: "fabric" | "wood"): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.fillStyle = "#808080";
    ctx.fillRect(0, 0, 256, 256);

    if (kind === "fabric") {
      for (let y = 0; y < 256; y += 3) {
        ctx.fillStyle = y % 6 === 0 ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0.12)";
        ctx.fillRect(0, y, 256, 1);
      }
      for (let x = 0; x < 256; x += 3) {
        ctx.fillStyle = x % 6 === 0 ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)";
        ctx.fillRect(x, 0, 1, 256);
      }
    } else {
      for (let i = 0; i < 90; i++) {
        const y = (i / 90) * 256;
        ctx.strokeStyle = i % 2 === 0 ? "rgba(255,255,255,0.09)" : "rgba(0,0,0,0.1)";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.bezierCurveTo(85, y + 6, 170, y - 6, 256, y);
        ctx.stroke();
      }
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  return tex;
}

/**
 * Creates a live monogram / brass nameplate texture
 */
export function createMonogramTexture(text: string, isBrass: boolean): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.fillStyle = isBrass ? "#D4AF63" : "#F3EDE2";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = isBrass ? "#6B4F19" : "#B8864B";
    ctx.lineWidth = 8;
    ctx.strokeRect(18, 18, canvas.width - 36, canvas.height - 36);

    const display = (text.trim() || "RC").toUpperCase().slice(0, 10);
    ctx.fillStyle = isBrass ? "#1E1608" : "#1A1816";
    ctx.font = "600 64px Georgia, serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(display, canvas.width / 2, canvas.height / 2);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}
