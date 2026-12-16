(function (global) {
  "use strict";

  const TEX_W = 1024;
  const TEX_H = 1440;

  function createCanvas() {
    const c = document.createElement("canvas");
    c.width = TEX_W;
    c.height = TEX_H;
    return c;
  }

  function drawPaperBase(ctx) {
    const bg = ctx.createRadialGradient(
      TEX_W * 0.5,
      TEX_H * 0.45,
      80,
      TEX_W * 0.5,
      TEX_H * 0.5,
      TEX_H * 0.72
    );
    bg.addColorStop(0, "#fffdf8");
    bg.addColorStop(0.65, "#faf4e6");
    bg.addColorStop(1, "#efe4cd");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, TEX_W, TEX_H);

    // Subtle golden floral mandala watermark
    ctx.save();
    ctx.translate(TEX_W / 2, TEX_H / 2);
    ctx.strokeStyle = "rgba(212, 175, 55, 0.16)";
    ctx.lineWidth = 2;
    for (let ring = 140; ring <= 420; ring += 140) {
      for (let i = 0; i < 12; i++) {
        ctx.save();
        ctx.rotate((i * Math.PI * 2) / 12);
        ctx.beginPath();
        ctx.ellipse(0, -ring * 0.55, 28, ring * 0.32, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
    }
    ctx.restore();
  }

  function drawGoldEmeraldFrame(ctx) {
    const goldGrad = ctx.createLinearGradient(0, 0, TEX_W, TEX_H);
    goldGrad.addColorStop(0, "#f5dc8f");
    goldGrad.addColorStop(0.3, "#c49b27");
    goldGrad.addColorStop(0.55, "#fff0bd");
    goldGrad.addColorStop(0.8, "#b88f1e");
    goldGrad.addColorStop(1, "#f5dc8f");

    ctx.strokeStyle = goldGrad;
    ctx.lineWidth = 18;
    ctx.strokeRect(24, 24, TEX_W - 48, TEX_H - 48);

    ctx.strokeStyle = "#0d352d";
    ctx.lineWidth = 4;
    ctx.strokeRect(46, 46, TEX_W - 92, TEX_H - 92);

    ctx.strokeStyle = "#d4af37";
    ctx.lineWidth = 2;
    ctx.strokeRect(58, 58, TEX_W - 116, TEX_H - 116);

    const corners = [
      [58, 58, 1, 1],
      [TEX_W - 58, 58, -1, 1],
      [58, TEX_H - 58, 1, -1],
      [TEX_W - 58, TEX_H - 58, -1, -1],
    ];
    corners.forEach(([x, y, sx, sy]) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(sx, sy);
      ctx.strokeStyle = "#0d352d";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(0, 56);
      ctx.quadraticCurveTo(0, 0, 56, 0);
      ctx.stroke();

      ctx.fillStyle = "#d4af37";
      ctx.beginPath();
      ctx.arc(16, 16, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#0d352d";
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.restore();
    });
  }

  function drawDivider(ctx, cx, y, width) {
    const grad = ctx.createLinearGradient(cx - width / 2, y, cx + width / 2, y);
    grad.addColorStop(0, "rgba(212, 175, 55, 0)");
    grad.addColorStop(0.25, "#d4af37");
    grad.addColorStop(0.5, "#0d352d");
    grad.addColorStop(0.75, "#d4af37");
    grad.addColorStop(1, "rgba(212, 175, 55, 0)");
    ctx.strokeStyle = grad;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx - width / 2, y);
    ctx.lineTo(cx + width / 2, y);
    ctx.stroke();

    ctx.fillStyle = "#d4af37";
    ctx.beginPath();
    ctx.moveTo(cx, y - 8);
    ctx.lineTo(cx + 8, y);
    ctx.lineTo(cx, y + 8);
    ctx.lineTo(cx - 8, y);
    ctx.closePath();
    ctx.fill();
  }

  function drawCoupleVector(ctx, cx, cy) {
    ctx.save();
    ctx.strokeStyle = "#0d352d";
    ctx.fillStyle = "rgba(212, 175, 55, 0.16)";
    ctx.lineWidth = 3;

    const bx = cx - 255;
    ctx.beginPath();
    ctx.arc(bx, cy - 36, 18, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(bx - 16, cy - 14);
    ctx.lineTo(bx + 16, cy - 14);
    ctx.lineTo(bx + 36, cy + 72);
    ctx.lineTo(bx - 36, cy + 72);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    const gx = cx + 255;
    ctx.beginPath();
    ctx.arc(gx, cy - 36, 18, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(gx - 18, cy - 42);
    ctx.quadraticCurveTo(gx, cy - 68, gx + 18, cy - 42);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(gx - 18, cy - 14);
    ctx.lineTo(gx + 18, cy - 14);
    ctx.lineTo(gx + 26, cy + 72);
    ctx.lineTo(gx - 26, cy + 72);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.restore();
  }

  function wrapCenteredText(ctx, text, cx, startY, maxWidth, lineHeight) {
    const words = text.split(" ");
    let line = "";
    let y = startY;
    for (let i = 0; i < words.length; i++) {
      const testLine = line ? line + " " + words[i] : words[i];
      if (ctx.measureText(testLine).width > maxWidth && line) {
        ctx.fillText(line, cx, y);
        line = words[i];
        y += lineHeight;
      } else {
        line = testLine;
      }
    }
    if (line) {
      ctx.fillText(line, cx, y);
      y += lineHeight;
    }
    return y;
  }

  function drawRoundedRect(ctx, rx, ry, rw, rh, rr) {
    ctx.beginPath();
    ctx.moveTo(rx + rr, ry);
    ctx.lineTo(rx + rw - rr, ry);
    ctx.quadraticCurveTo(rx + rw, ry, rx + rw, ry + rr);
    ctx.lineTo(rx + rw, ry + rh - rr);
    ctx.quadraticCurveTo(rx + rw, ry + rh, rx + rw - rr, ry + rh);
    ctx.lineTo(rx + rr, ry + rh);
    ctx.quadraticCurveTo(rx, ry + rh, rx, ry + rh - rr);
    ctx.lineTo(rx, ry + rr);
    ctx.quadraticCurveTo(rx, ry, rx + rr, ry);
    ctx.closePath();
  }

  function renderFrontCover() {
    const c = createCanvas();
    const ctx = c.getContext("2d");
    drawPaperBase(ctx);
    drawGoldEmeraldFrame(ctx);

    const cx = TEX_W / 2;
    ctx.textAlign = "center";

    ctx.fillStyle = "#0d352d";
    ctx.font = '700 28px "Cinzel", serif';
    ctx.fillText("|| SHRI GANESHAYA NAMAH ||", cx, 138);

    // Emerald & Gold Mandala Crest
    ctx.save();
    ctx.translate(cx, 355);
    const ringGrad = ctx.createLinearGradient(-150, -150, 150, 150);
    ringGrad.addColorStop(0, "#fff2c2");
    ringGrad.addColorStop(0.5, "#c59d29");
    ringGrad.addColorStop(1, "#f5dc8f");
    ctx.fillStyle = ringGrad;
    ctx.beginPath();
    ctx.arc(0, 0, 145, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#0d352d";
    ctx.lineWidth = 6;
    ctx.stroke();

    ctx.fillStyle = "#0b2d26";
    ctx.beginPath();
    ctx.arc(0, 0, 122, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "#f4dc95";
    ctx.lineWidth = 2.5;
    ctx.setLineDash([7, 7]);
    ctx.beginPath();
    ctx.arc(0, 0, 110, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = "#f4dc95";
    ctx.font = '700 46px "Cinzel", serif';
    ctx.fillText("SHUBH", 0, -10);
    ctx.font = '700 46px "Cinzel", serif';
    ctx.fillText("LAGNA", 0, 48);
    ctx.restore();

    ctx.fillStyle = "#4d5952";
    ctx.font = '600 28px "Cormorant Garamond", serif';
    ctx.fillText("ROYAL WEDDING INVITATION", cx, 570);
    drawDivider(ctx, cx, 608, 420);

    ctx.fillStyle = "#09241f";
    ctx.font = '700 88px "Cormorant Garamond", serif';
    ctx.fillText("Chi. Nancy", cx, 725);

    ctx.fillStyle = "#f5dc8f";
    ctx.beginPath();
    ctx.arc(cx, 792, 34, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#0d352d";
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.fillStyle = "#0d352d";
    ctx.font = 'italic 700 42px "Cormorant Garamond", serif';
    ctx.fillText("&", cx, 806);

    ctx.fillStyle = "#09241f";
    ctx.font = '700 88px "Cormorant Garamond", serif';
    ctx.fillText("Chi. Het", cx, 900);

    drawDivider(ctx, cx, 965, 480);

    ctx.fillStyle = "#0d352d";
    ctx.font = '700 32px "Cinzel", serif';
    ctx.fillText("SUNDAY, 31 JANUARY 2027", cx, 1035);

    ctx.fillStyle = "#4a4337";
    ctx.font = '600 24px "Plus Jakarta Sans", sans-serif';
    ctx.fillText("Mu. Dholi, Ta.Po. Lunawada, Dist. Mahisagar", cx, 1088);

    // Bottom pill
    ctx.fillStyle = "#0b2d26";
    ctx.fillRect(cx - 190, 1280, 380, 56);
    ctx.strokeStyle = "#d4af37";
    ctx.lineWidth = 3;
    ctx.strokeRect(cx - 190, 1280, 380, 56);
    ctx.fillStyle = "#f4dc95";
    ctx.font = '700 22px "Cinzel", serif';
    ctx.fillText("CLICK TO OPEN CARD", cx, 1316);

    return c;
  }

  function renderInsideLeft() {
    const c = createCanvas();
    const ctx = c.getContext("2d");
    drawPaperBase(ctx);
    drawGoldEmeraldFrame(ctx);

    const cx = TEX_W / 2;
    ctx.textAlign = "center";

    ctx.fillStyle = "#0d352d";
    ctx.font = '700 24px "Cinzel", serif';
    ctx.fillText("|| SHRI GANESHAYA NAMAH ||", cx, 118);

    ctx.fillStyle = "#7a6423";
    ctx.font = 'italic 600 22px "Cormorant Garamond", serif';
    ctx.fillText(
      "Vakratunda Mahakaya... Nirvighnam Kuru Me Deva Sarva Karyeshu Sarvada ||",
      cx,
      154
    );

    drawDivider(ctx, cx, 182, 760);

    ctx.fillStyle = "#1c2b26";
    ctx.font = '600 25px "Plus Jakarta Sans", sans-serif';
    let y = 242;
    y = wrapCenteredText(
      ctx,
      "From auspicious village Dholi, Shri Vadilal Sankalbhai Patel & A.Sau. Rasilaben Vadilal Patel convey Jay Shri Ambe.",
      cx,
      y,
      780,
      36
    );
    y += 12;
    y = wrapCenteredText(
      ctx,
      "With the boundless grace of Maa Ambe, we joyfully invite you to the auspicious wedding of the beloved daughter of Shri Jayeshbhai Vadilal Patel & A.Sau. Shilpaben Jayeshbhai Patel,",
      cx,
      y,
      780,
      36
    );

    drawCoupleVector(ctx, cx, y + 100);

    ctx.fillStyle = "#09241f";
    ctx.font = '700 62px "Cormorant Garamond", serif';
    ctx.fillText("Chi. Nancy", cx, y + 78);

    ctx.fillStyle = "#9c791b";
    ctx.font = '700 24px "Cinzel", serif';
    ctx.fillText("* WEDS *", cx, y + 128);

    ctx.fillStyle = "#09241f";
    ctx.font = '700 62px "Cormorant Garamond", serif';
    ctx.fillText("Chi. Het", cx, y + 194);

    ctx.fillStyle = "#1c2b26";
    ctx.font = '500 24px "Plus Jakarta Sans", sans-serif';
    let y2 = wrapCenteredText(
      ctx,
      "(Son of Shri Alpeshbhai Jayantibhai Patel & A.Sau. Kalpanaben Alpeshbhai Patel, Village - Motighoda)",
      cx,
      y + 258,
      760,
      35
    );
    y2 += 20;
    y2 = wrapCenteredText(
      ctx,
      "On Vikram Samvat 2083, Posh Vad - Dasham, Sunday, 31-01-2027. Kindly grace the occasion with your entire family and bless the newlyweds.",
      cx,
      y2,
      780,
      36
    );

    drawDivider(ctx, cx, 1185, 720);
    ctx.fillStyle = "#0d352d";
    ctx.font = '700 24px "Cinzel", serif';
    ctx.fillText("INVITED BY (NIMANTRAK)", cx, 1235);

    ctx.fillStyle = "#1c2b26";
    ctx.font = '600 24px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(
      "Shri Patel Jayeshbhai Vadilal  •  A.Sau. Patel Shilpaben Jayeshbhai",
      cx,
      1282
    );

    ctx.fillStyle = "#6c5920";
    ctx.font = '600 22px "Plus Jakarta Sans", sans-serif';
    ctx.fillText("Venue: Mu. Dholi, Ta.Po. Lunawada, Dist. Mahisagar", cx, 1328);

    return c;
  }

  function renderInsideRight() {
    const c = createCanvas();
    const ctx = c.getContext("2d");
    drawPaperBase(ctx);
    drawGoldEmeraldFrame(ctx);

    const cx = TEX_W / 2;
    ctx.textAlign = "center";

    ctx.fillStyle = "#0d352d";
    ctx.font = '700 24px "Cinzel", serif';
    ctx.fillText("|| SHRI GANESHAYA NAMAH ||", cx, 112);

    ctx.fillStyle = "#09241f";
    ctx.font = '700 44px "Cinzel", serif';
    ctx.fillText("MANGALIK PRASANGO", cx, 180);

    drawDivider(ctx, cx, 220, 720);

    const events = [
      ["Ganesh Sthapana", "30-01-2027, Sat", "8:00 AM"],
      ["Mandap Muhurat", "30-01-2027, Sat", "9:00 AM"],
      ["Grahshanti", "30-01-2027, Sat", "10:00 AM"],
      ["Mameru", "30-01-2027, Sat", "2:00 PM"],
      ["Raas-Garba", "30-01-2027, Sat", "9:00 PM"],
      ["Jan Aagman", "31-01-2027, Sun", "9:30 AM"],
      ["Bhojan Samarambh", "31-01-2027, Sun", "11:00 AM"],
      ["Hast Melap", "31-01-2027, Sun", "12:00 PM"],
    ];

    const colX = [295, 729];
    const startY = 278;
    const rowH = 225;

    events.forEach((ev, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const x = colX[col];
      const y = startY + row * rowH;

      ctx.fillStyle =
        idx === 7 ? "rgba(13, 53, 45, 0.1)" : "rgba(255, 255, 255, 0.85)";
      ctx.strokeStyle = idx === 7 ? "#0d352d" : "#d4af37";
      ctx.lineWidth = idx === 7 ? 3 : 2;
      drawRoundedRect(ctx, x - 190, y, 380, 190, 18);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "#0d352d";
      ctx.font = '700 30px "Cormorant Garamond", serif';
      ctx.fillText("✦ " + ev[0] + " ✦", x, y + 60);

      ctx.fillStyle = "#3f3b32";
      ctx.font = '600 22px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(ev[1], x, y + 110);

      ctx.fillStyle = "#9c791b";
      ctx.font = '700 24px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(ev[2], x, y + 154);
    });

    drawDivider(ctx, cx, 1208, 720);
    ctx.fillStyle = "#0d352d";
    ctx.font = '700 26px "Cinzel", serif';
    ctx.fillText("✦ SHUBH LAGNA STHAL (VENUE) ✦", cx, 1265);

    ctx.fillStyle = "#1c2b26";
    ctx.font = '700 26px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(
      "Mu. Dholi, Ta.Po. Lunawada, Dist. Mahisagar",
      cx,
      1320
    );

    return c;
  }

  function renderBackCover() {
    const c = createCanvas();
    const ctx = c.getContext("2d");
    drawPaperBase(ctx);
    drawGoldEmeraldFrame(ctx);

    const cx = TEX_W / 2;
    ctx.textAlign = "center";

    ctx.save();
    ctx.translate(cx, 400);
    const goldGrad = ctx.createLinearGradient(-140, -140, 140, 140);
    goldGrad.addColorStop(0, "#fff2c2");
    goldGrad.addColorStop(0.5, "#c59d29");
    goldGrad.addColorStop(1, "#f5dc8f");
    ctx.fillStyle = goldGrad;
    ctx.beginPath();
    ctx.arc(0, 0, 140, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#0d352d";
    ctx.lineWidth = 6;
    ctx.stroke();

    ctx.fillStyle = "#09241f";
    ctx.font = '700 66px "Cinzel", serif';
    ctx.fillText("N ♥ H", 0, 24);
    ctx.restore();

    drawDivider(ctx, cx, 610, 480);

    ctx.fillStyle = "#0d352d";
    ctx.font = '700 32px "Cinzel", serif';
    ctx.fillText("INVITED BY (NIMANTRAK)", cx, 690);

    ctx.fillStyle = "#1c2b26";
    ctx.font = '700 32px "Cormorant Garamond", serif';
    ctx.fillText("Shri Patel Jayeshbhai Vadilal", cx, 760);
    ctx.fillText("A.Sau. Patel Shilpaben Jayeshbhai", cx, 818);

    drawDivider(ctx, cx, 900, 420);

    ctx.fillStyle = "#82661b";
    ctx.font = '700 24px "Cinzel", serif';
    ctx.fillText("SHUBH STHAL (VENUE)", cx, 965);
    ctx.fillStyle = "#09241f";
    ctx.font = '700 26px "Plus Jakarta Sans", sans-serif';
    ctx.fillText("Mu. Dholi, Ta.Po. Lunawada, Dist. Mahisagar", cx, 1020);

    ctx.fillStyle = "#0d352d";
    ctx.font = 'italic 600 28px "Cormorant Garamond", serif';
    ctx.fillText("With Warmest Regards & Blessings", cx, 1235);

    return c;
  }

  function renderPaperBumpCanvas() {
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext("2d");
    const imgData = ctx.createImageData(256, 256);
    for (let i = 0; i < imgData.data.length; i += 4) {
      const v = 120 + Math.floor(Math.random() * 24);
      imgData.data[i] = v;
      imgData.data[i + 1] = v;
      imgData.data[i + 2] = v;
      imgData.data[i + 3] = 255;
    }
    ctx.putImageData(imgData, 0, 0);
    return c;
  }

  global.WeddingCardTextures = {
    createCanvases() {
      return {
        frontCover: renderFrontCover(),
        insideLeft: renderInsideLeft(),
        insideRight: renderInsideRight(),
        backCover: renderBackCover(),
      };
    },
    createTextures(THREE) {
      const canvases = this.createCanvases();
      const makeTex = (canvas) => {
        const tex = new THREE.CanvasTexture(canvas);
        tex.anisotropy = 8;
        tex.encoding = THREE.sRGBEncoding;
        tex.needsUpdate = true;
        return tex;
      };
      const bump = new THREE.CanvasTexture(renderPaperBumpCanvas());
      bump.wrapS = THREE.RepeatWrapping;
      bump.wrapT = THREE.RepeatWrapping;
      bump.repeat.set(4, 4);

      return {
        frontCover: makeTex(canvases.frontCover),
        insideLeft: makeTex(canvases.insideLeft),
        insideRight: makeTex(canvases.insideRight),
        backCover: makeTex(canvases.backCover),
        bumpMap: bump,
      };
    },
  };
})(window);
