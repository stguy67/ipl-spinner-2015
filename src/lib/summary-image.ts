import { FRANCHISE_BY_CODE, ROLE_SHORT, type FranchiseCode } from "@/data/ipl2015";
import type { DraftTeam } from "@/lib/draft";

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

export async function generateDraftSummaryPng(teams: DraftTeam[]): Promise<string> {
  if (typeof document !== "undefined" && document.fonts) {
    await document.fonts.ready;
  }

  // Preload every franchise logo needed
  const codes = new Set<FranchiseCode>();
  for (const team of teams) {
    for (const pick of team.picks) {
      codes.add(pick.franchiseCode);
    }
  }
  const logoImages = new Map<FranchiseCode, HTMLImageElement>();
  await Promise.all(
    Array.from(codes).map(async (code) => {
      try {
        const img = await loadImage(FRANCHISE_BY_CODE[code].logoUrl);
        logoImages.set(code, img);
      } catch {
        // skip if logo fails
      }
    }),
  );

  const scale = 2;
  const cols = teams.length === 1 ? 1 : 2;
  const rowsCount = Math.ceil(teams.length / cols);

  const pad = 40;
  const headerH = 82;
  const colGap = 24;
  const rowGap = 24;
  const cardW = 460;
  const rowH = 38;
  const cardPad = 20;
  const cardHeaderH = 44;
  const maxPicks = Math.max(11, ...teams.map((t) => t.picks.length));
  const cardH = cardPad * 2 + cardHeaderH + maxPicks * rowH + 8;

  const width = pad * 2 + cols * cardW + (cols - 1) * colGap;
  const height = pad * 2 + headerH + rowsCount * cardH + (rowsCount - 1) * rowGap + 24;

  const canvas = document.createElement("canvas");
  canvas.width = width * scale;
  canvas.height = height * scale;

  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas 2D context unavailable");
  ctx.scale(scale, scale);

  // Pure white background matching Nation Spinner
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, width, height);

  // Top Header
  ctx.fillStyle = "#64748b";
  ctx.font = '700 11px "Space Grotesk", ui-sans-serif, system-ui, sans-serif';
  ctx.fillText("CRICKET ARCADE", pad, pad + 12);

  ctx.fillStyle = "#181818";
  ctx.font = '400 38px "Anton", Impact, sans-serif';
  ctx.fillText("IPL SPINNER 2015", pad, pad + 52);

  ctx.fillStyle = "#64748b";
  ctx.font = '700 12px "Space Grotesk", ui-sans-serif, system-ui, sans-serif';
  ctx.textAlign = "right";
  ctx.fillText("FINAL DRAFT SUMMARY", width - pad, pad + 50);
  ctx.textAlign = "left";

  // 2px solid header divider
  ctx.fillStyle = "#181818";
  ctx.fillRect(pad, pad + 64, width - pad * 2, 2);

  // Team Cards
  const startY = pad + headerH;
  teams.forEach((team, idx) => {
    const col = idx % cols;
    const row = Math.floor(idx / cols);
    const x = pad + col * (cardW + colGap);
    const y = startY + row * (cardH + rowGap);

    // Hard offset shadow
    drawRoundedRect(ctx, x + 5, y + 5, cardW, cardH, 16);
    ctx.fillStyle = "#181818";
    ctx.fill();

    // White card surface with 2px black border
    drawRoundedRect(ctx, x, y, cardW, cardH, 16);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = "#181818";
    ctx.stroke();

    // Team name header
    ctx.fillStyle = "#181818";
    ctx.font = '400 26px "Anton", Impact, sans-serif';
    ctx.fillText(team.name.toUpperCase(), x + cardPad, y + cardPad + 24, cardW - 110);

    // Pick count badge
    const badgeText = `${team.picks.length}/11`;
    const badgeW = 48;
    const badgeH = 22;
    drawRoundedRect(ctx, x + cardW - cardPad - badgeW, y + cardPad + 5, badgeW, badgeH, 11);
    ctx.fillStyle = "#f1f5f9";
    ctx.fill();
    ctx.fillStyle = "#181818";
    ctx.font = '700 11px "Space Grotesk", ui-sans-serif, system-ui, sans-serif';
    ctx.textAlign = "center";
    ctx.fillText(badgeText, x + cardW - cardPad - badgeW / 2, y + cardPad + 20);
    ctx.textAlign = "left";

    // Subtle divider below team name
    ctx.fillStyle = "#e2e8f0";
    ctx.fillRect(x + cardPad, y + cardPad + cardHeaderH - 6, cardW - cardPad * 2, 1.5);

    // Player rows: franchise logo + player name + role tag
    team.picks.forEach((pick, pIdx) => {
      const ry = y + cardPad + cardHeaderH + 4 + pIdx * rowH;

      // Subtle alternating tint
      if (pIdx % 2 === 1) {
        drawRoundedRect(ctx, x + cardPad - 4, ry, cardW - cardPad * 2 + 8, rowH - 4, 8);
        ctx.fillStyle = "#f8fafc";
        ctx.fill();
      }

      // Row index
      ctx.fillStyle = "#94a3b8";
      ctx.font = '700 11px "Space Grotesk", ui-sans-serif, system-ui, sans-serif';
      ctx.fillText(`${pIdx + 1}.`, x + cardPad, ry + 21);

      // Franchise logo box
      const logoBoxX = x + cardPad + 24;
      const logoBoxY = ry + 3;
      const logoBoxSize = 28;
      drawRoundedRect(ctx, logoBoxX, logoBoxY, logoBoxSize, logoBoxSize, 6);
      ctx.fillStyle = "#ffffff";
      ctx.fill();
      ctx.lineWidth = 1;
      ctx.strokeStyle = "#cbd5e1";
      ctx.stroke();

      const logoImg = logoImages.get(pick.franchiseCode);
      if (logoImg) {
        const inner = logoBoxSize - 4;
        const ratio = Math.min(inner / logoImg.width, inner / logoImg.height);
        const dw = logoImg.width * ratio;
        const dh = logoImg.height * ratio;
        ctx.drawImage(
          logoImg,
          logoBoxX + (logoBoxSize - dw) / 2,
          logoBoxY + (logoBoxSize - dh) / 2,
          dw,
          dh,
        );
      }

      // Player name beside the logo
      const label = `${pick.playerName}${pick.captain ? " (C)" : ""}`;
      ctx.fillStyle = "#181818";
      ctx.font = '700 14px "Space Grotesk", ui-sans-serif, system-ui, sans-serif';
      ctx.fillText(label, logoBoxX + logoBoxSize + 12, ry + 21, cardW - cardPad * 2 - 130);

      // Role pill on right
      const roleLabel = ROLE_SHORT[pick.role];
      const pillW = 42;
      const pillH = 20;
      const pillX = x + cardW - cardPad - pillW;
      const pillY = ry + 7;
      drawRoundedRect(ctx, pillX, pillY, pillW, pillH, 6);
      ctx.fillStyle = "#f1f5f9";
      ctx.fill();
      ctx.fillStyle = "#475569";
      ctx.font = '700 10px "Space Grotesk", ui-sans-serif, system-ui, sans-serif';
      ctx.textAlign = "center";
      ctx.fillText(roleLabel, pillX + pillW / 2, pillY + 13.5);
      ctx.textAlign = "left";
    });
  });

  // Footer note
  ctx.fillStyle = "#94a3b8";
  ctx.font = '700 11px "Space Grotesk", ui-sans-serif, system-ui, sans-serif';
  ctx.textAlign = "center";
  ctx.fillText("IPL SPINNER 2015 · 8 AUTHENTIC FRANCHISES · 202 VERIFIED PLAYERS", width / 2, height - 18);

  return canvas.toDataURL("image/png");
}