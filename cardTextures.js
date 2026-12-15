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
    // Pearl white background with delicate silver floral-sheen radial gradient
    const bg = ctx.createRadialGradient(
      TEX_W * 0.5,
      TEX_H * 0.45,
      80,
      TEX_W * 0.5,
      TEX_H * 0.5,
      TEX_H * 0.72
    );
    bg.addColorStop(0, "#ffffff");
    bg.addColorStop(0.6, "#fbf8f8");
    bg.addColorStop(1, "#f2ecee");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, TEX_W, TEX_H);

    // Subtle damask floral watermark petals
    ctx.save();
    ctx.translate(TEX_W / 2, TEX_H / 2);
    ctx.strokeStyle = "rgba(182, 189, 199, 0.2)";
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

  function drawSilverRedFrame(ctx) {
    // Outer brushed metallic silver border
    const silverGrad = ctx.createLinearGradient(0, 0, TEX_W, TEX_H);
    silverGrad.addColorStop(0, "#e5e7eb");
    silverGrad.addColorStop(0.25, "#9ca3af");
    silverGrad.addColorStop(0.5, "#f9fafb");
    silverGrad.addColorStop(0.75, "#9ca3af");
    silverGrad.addColorStop(1, "#e5e7eb");

    ctx.strokeStyle = silverGrad;
    ctx.lineWidth = 18;
    ctx.strokeRect(24, 24, TEX_W - 48, TEX_H - 48);

    // Crimson inner hairline
    ctx.strokeStyle = "#9e1324";
    ctx.lineWidth = 4;
    ctx.strokeRect(46, 46, TEX_W - 92, TEX_H - 92);

    // Secondary thin silver border
    ctx.strokeStyle = "#b8bec8";
    ctx.lineWidth = 2;
    ctx.strokeRect(58, 58, TEX_W - 116, TEX_H - 116);

    // Corner filigree ornaments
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
      ctx.strokeStyle = "#9e1324";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(0, 56);
      ctx.quadraticCurveTo(0, 0, 56, 0);
      ctx.stroke();

      ctx.fillStyle = "#c0c5ce";
      ctx.beginPath();
      ctx.arc(16, 16, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#9e1324";
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.restore();
    });
  }

  function drawDivider(ctx, cx, y, width) {
    const grad = ctx.createLinearGradient(cx - width / 2, y, cx + width / 2, y);
    grad.addColorStop(0, "rgba(158, 19, 36, 0)");
    grad.addColorStop(0.25, "#b8bec8");
    grad.addColorStop(0.5, "#9e1324");
    grad.addColorStop(0.75, "#b8bec8");
    grad.addColorStop(1, "rgba(158, 19, 36, 0)");
    ctx.strokeStyle = grad;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx - width / 2, y);
    ctx.lineTo(cx + width / 2, y);
    ctx.stroke();

    ctx.fillStyle = "#9e1324";
    ctx.beginPath();
    ctx.moveTo(cx, y - 8);
    ctx.lineTo(cx + 8, y);
    ctx.lineTo(cx, y + 8);
    ctx.lineTo(cx - 8, y);
    ctx.closePath();
    ctx.fill();
  }

  function drawSwastika(ctx, cx, cy, size, color) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.strokeStyle = color;
    ctx.lineWidth = Math.max(2.5, size * 0.14);
    ctx.lineCap = "round";
    const h = size * 0.48;
    // Vertical & horizontal arms
    ctx.beginPath();
    ctx.moveTo(0, -h);
    ctx.lineTo(0, h);
    ctx.moveTo(-h, 0);
    ctx.lineTo(h, 0);
    // Tips
    ctx.moveTo(0, -h);
    ctx.lineTo(h, -h);
    ctx.moveTo(h, 0);
    ctx.lineTo(h, h);
    ctx.moveTo(0, h);
    ctx.lineTo(-h, h);
    ctx.moveTo(-h, 0);
    ctx.lineTo(-h, -h);
    ctx.stroke();

    ctx.fillStyle = color;
    const d = h * 0.45;
    [
      [-d, -d],
      [d, -d],
      [d, d],
      [-d, d],
    ].forEach(([dx, dy]) => {
      ctx.beginPath();
      ctx.arc(dx, dy, size * 0.06, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.restore();
  }

  function drawCoupleVector(ctx, cx, cy) {
    ctx.save();
    ctx.strokeStyle = "#9e1324";
    ctx.fillStyle = "rgba(158, 19, 36, 0.08)";
    ctx.lineWidth = 3;

    // Bride silhouette (left)
    const bx = cx - 260;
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

    // Groom silhouette (right)
    const gx = cx + 260;
    ctx.beginPath();
    ctx.arc(gx, cy - 36, 18, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Turban kalgi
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

  function renderFrontCover(lang) {
    const c = createCanvas();
    const ctx = c.getContext("2d");
    drawPaperBase(ctx);
    drawSilverRedFrame(ctx);

    const cx = TEX_W / 2;

    // Sacred Header
    ctx.textAlign = "center";
    ctx.fillStyle = "#9e1324";
    ctx.font = '700 32px "Noto Serif Gujarati", serif';
    ctx.fillText("|| શ્રી ગણેશાય નમઃ ||", cx, 138);

    // Ornate silver & crimson mandala crest
    ctx.save();
    ctx.translate(cx, 355);
    const ringGrad = ctx.createLinearGradient(-150, -150, 150, 150);
    ringGrad.addColorStop(0, "#ffffff");
    ringGrad.addColorStop(0.5, "#b4bac4");
    ringGrad.addColorStop(1, "#e5e7eb");
    ctx.fillStyle = ringGrad;
    ctx.beginPath();
    ctx.arc(0, 0, 145, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#9e1324";
    ctx.lineWidth = 6;
    ctx.stroke();

    ctx.fillStyle = "#9e1324";
    ctx.beginPath();
    ctx.arc(0, 0, 122, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "#e5e7eb";
    ctx.lineWidth = 2.5;
    ctx.setLineDash([7, 7]);
    ctx.beginPath();
    ctx.arc(0, 0, 110, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = "#ffffff";
    ctx.font = '700 54px "Noto Serif Gujarati", "Cinzel", serif';
    ctx.fillText(lang === "en" ? "SHUBH" : "શુભ", 0, -10);
    ctx.font = '700 48px "Noto Serif Gujarati", "Cinzel", serif';
    ctx.fillText(lang === "en" ? "LAGNA" : "લગ્ન", 0, 48);
    ctx.restore();

    // Subtitle
    ctx.fillStyle = "#655256";
    ctx.font = '600 28px "Noto Sans Gujarati", "Cormorant Garamond", serif';
    ctx.fillText(
      lang === "en" ? "WEDDING INVITATION" : "સ્નેહભર્યું લગ્ન આમંત્રણ",
      cx,
      570
    );
    drawDivider(ctx, cx, 608, 420);

    // Couple Names
    ctx.fillStyle = "#740b18";
    ctx.font = '700 84px "Noto Serif Gujarati", "Cormorant Garamond", serif';
    ctx.fillText(lang === "en" ? "Chi. Nancy" : "ચિ. નેન્સી", cx, 725);

    // Silver badge "&"
    ctx.fillStyle = "#e5e7eb";
    ctx.beginPath();
    ctx.arc(cx, 792, 34, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#9e1324";
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.fillStyle = "#9e1324";
    ctx.font = 'italic 700 42px "Cormorant Garamond", serif';
    ctx.fillText("&", cx, 806);

    ctx.fillStyle = "#740b18";
    ctx.font = '700 84px "Noto Serif Gujarati", "Cormorant Garamond", serif';
    ctx.fillText(lang === "en" ? "Chi. Het" : "ચિ. હેત", cx, 900);

    drawDivider(ctx, cx, 965, 480);

    // Date & Venue Banner
    ctx.fillStyle = "#9e1324";
    ctx.font = '700 34px "Noto Sans Gujarati", "Cinzel", serif';
    ctx.fillText(
      lang === "en" ? "SUNDAY, 31 JANUARY 2027" : "રવિવાર, તા. ૩૧-૦૧-૨૦૨૭",
      cx,
      1035
    );

    ctx.fillStyle = "#4b383c";
    ctx.font = '500 26px "Noto Sans Gujarati", sans-serif';
    ctx.fillText(
      lang === "en"
        ? "Mu. Dholi, Ta.Po. Lunawada, Dist. Mahisagar"
        : "મુ. ધોળી, તા.પો. લુણાવાડા, જિ. મહીસાગર",
      cx,
      1090
    );

    // Tap to Open prompt pill at bottom
    ctx.fillStyle = "#9e1324";
    ctx.fillRect(cx - 185, 1280, 370, 56);
    ctx.strokeStyle = "#d1d5db";
    ctx.lineWidth = 3;
    ctx.strokeRect(cx - 185, 1280, 370, 56);
    ctx.fillStyle = "#ffffff";
    ctx.font = '600 24px "Noto Sans Gujarati", sans-serif';
    ctx.fillText(
      lang === "en" ? "CLICK TO OPEN CARD" : "વાંચવા માટે ક્લિક કરો",
      cx,
      1316
    );

    return c;
  }

  function renderInsideLeft(lang) {
    const c = createCanvas();
    const ctx = c.getContext("2d");
    drawPaperBase(ctx);
    drawSilverRedFrame(ctx);

    const cx = TEX_W / 2;
    ctx.textAlign = "center";

    // Top invocations
    ctx.fillStyle = "#9e1324";
    ctx.font = '700 28px "Noto Serif Gujarati", serif';
    ctx.fillText("|| શ્રી ગણેશાય નમઃ ||", 245, 122);

    ctx.font = '500 20px "Noto Serif Gujarati", serif';
    ctx.fillText("વક્રતુંડ મહાકાય... સર્વ કાર્યેષુ સર્વદા ||", 730, 122);

    drawDivider(ctx, cx, 152, 760);

    if (lang === "en") {
      ctx.fillStyle = "#2a181b";
      ctx.font = '600 25px "Plus Jakarta Sans", sans-serif';
      let y = 215;
      y = wrapCenteredText(
        ctx,
        "From auspicious village Dholi, Shri Vadilal Sankalbhai Patel & A.Sau. Rasilaben Vadilal Patel convey Jay Shri Ambe.",
        cx,
        y,
        780,
        36
      );
      y += 14;
      y = wrapCenteredText(
        ctx,
        "With the boundless grace of Maa Ambe, we joyfully invite you to the wedding of the beloved daughter of Shri Jayeshbhai Vadilal Patel & A.Sau. Shilpaben Jayeshbhai Patel,",
        cx,
        y,
        780,
        36
      );

      drawCoupleVector(ctx, cx, y + 100);

      ctx.fillStyle = "#740b18";
      ctx.font = '700 58px "Cormorant Garamond", serif';
      ctx.fillText("Chi. Nancy", cx, y + 75);

      ctx.fillStyle = "#9e1324";
      ctx.font = '600 24px "Cinzel", serif';
      ctx.fillText("* WEDS *", cx, y + 125);

      ctx.fillStyle = "#740b18";
      ctx.font = '700 58px "Cormorant Garamond", serif';
      ctx.fillText("Chi. Het", cx, y + 190);

      ctx.fillStyle = "#2a181b";
      ctx.font = '500 24px "Plus Jakarta Sans", sans-serif';
      let y2 = wrapCenteredText(
        ctx,
        "(Son of Shri Alpeshbhai Jayantibhai Patel & A.Sau. Kalpanaben Alpeshbhai Patel, Village - Motighoda)",
        cx,
        y + 255,
        760,
        35
      );
      y2 += 24;
      y2 = wrapCenteredText(
        ctx,
        "On the auspicious day of Vikram Samvat 2083, Posh Vad Dasham, Sunday, 31-01-2027. Kindly grace the occasion with your family to bless the newlyweds.",
        cx,
        y2,
        780,
        36
      );
    } else {
      ctx.textAlign = "left";
      ctx.fillStyle = "#9e1324";
      ctx.font = '700 28px "Noto Serif Gujarati", serif';
      ctx.fillText("સ્નેહીશ્રી,", 110, 205);

      ctx.textAlign = "center";
      ctx.fillStyle = "#2a181b";
      ctx.font = '500 27px "Noto Sans Gujarati", sans-serif';
      let y = 258;
      y = wrapCenteredText(
        ctx,
        "શુભ સ્થળ ધોળીથી લી. શ્રી વાડીલાલ સાંકળભાઈ પટેલ તથા અ.સૌ. રસીલાબેન વાડીલાલ પટેલના જય શ્રી અંબે વાંચશોજી.",
        cx,
        y,
        780,
        42
      );
      y += 10;
      y = wrapCenteredText(
        ctx,
        "સહર્ષ જણાવવાનું કે શ્રી અંબે માતાજીની અસીમ કૃપાથી અમારા સુપુત્ર શ્રી જયેશભાઈ વાડીલાલ પટેલ તથા અ.સૌ. શિલ્પાબેન જયેશભાઈ પટેલની",
        cx,
        y,
        780,
        42
      );

      ctx.fillStyle = "#9e1324";
      ctx.font = '700 30px "Noto Serif Gujarati", serif';
      ctx.fillText("સુપુત્રી", cx, y + 36);

      drawCoupleVector(ctx, cx, y + 130);

      ctx.fillStyle = "#740b18";
      ctx.font = '700 64px "Noto Serif Gujarati", serif';
      ctx.fillText("ચિ. નેન્સી", cx, y + 110);

      ctx.fillStyle = "#9e1324";
      ctx.font = '700 28px "Noto Serif Gujarati", serif';
      ctx.fillText("❖ ના શુભ લગ્ન ❖", cx, y + 162);

      ctx.fillStyle = "#740b18";
      ctx.font = '700 64px "Noto Serif Gujarati", serif';
      ctx.fillText("ચિ. હેત", cx, y + 235);

      ctx.fillStyle = "#2a181b";
      ctx.font = '500 25px "Noto Sans Gujarati", sans-serif';
      let y2 = wrapCenteredText(
        ctx,
        "(ગામ - મોતીઘોડા નિવાસી શ્રી અલ્પેશભાઈ જયંતિભાઈ પટેલ તથા અ.સૌ. કલ્પનાબેન અલ્પેશભાઈ પટેલના સુપુત્ર)",
        cx,
        y + 298,
        770,
        38
      );
      y2 += 18;
      y2 = wrapCenteredText(
        ctx,
        "સાથે વિક્રમ સંવત ૨૦૮૩ પોષ વદ - દશમ ને રવિવાર તા. ૩૧-૦૧-૨૦૨૭ ના શુભદિને નિરધાર્યા છે. તો આ શુભ પ્રસંગે નવદંપતિને અંતરના આશીર્વાદ આપવા આપ સહકુટુંબ સહ પરિવાર સાથે પધારવા ભાવભીનું આમંત્રણ છે.",
        cx,
        y2,
        780,
        40
      );
    }

    // Bottom Host Box
    drawDivider(ctx, cx, 1185, 720);
    ctx.textAlign = "center";
    ctx.fillStyle = "#9e1324";
    ctx.font = '700 26px "Noto Serif Gujarati", sans-serif';
    ctx.fillText(lang === "en" ? "Invited By:" : "નિમંત્રક :-", cx, 1235);

    ctx.fillStyle = "#2a181b";
    ctx.font = '600 25px "Noto Sans Gujarati", sans-serif';
    ctx.fillText(
      lang === "en"
        ? "Shri Patel Jayeshbhai Vadilal  •  A.Sau. Patel Shilpaben Jayeshbhai"
        : "શ્રી પટેલ જયેશભાઈ વાડીલાલ  •  અ.સૌ. પટેલ શિલ્પાબેન જયેશભાઈ",
      cx,
      1282
    );

    ctx.fillStyle = "#655256";
    ctx.font = '600 23px "Noto Sans Gujarati", sans-serif';
    ctx.fillText(
      lang === "en"
        ? "Venue: Mu. Dholi, Ta.Po. Lunawada, Dist. Mahisagar"
        : "શુભ સ્થળ : મુ. ધોળી, તા.પો. લુણાવાડા, જિ. મહીસાગર",
      cx,
      1328
    );

    return c;
  }

  function renderInsideRight(lang) {
    const c = createCanvas();
    const ctx = c.getContext("2d");
    drawPaperBase(ctx);
    drawSilverRedFrame(ctx);

    const cx = TEX_W / 2;
    ctx.textAlign = "center";

    ctx.fillStyle = "#9e1324";
    ctx.font = '700 26px "Noto Serif Gujarati", serif';
    ctx.fillText("|| શ્રી ગણેશાય નમઃ ||", cx, 112);

    drawSwastika(ctx, 215, 168, 36, "#9e1324");
    drawSwastika(ctx, TEX_W - 215, 168, 36, "#9e1324");

    ctx.fillStyle = "#740b18";
    ctx.font = '700 46px "Noto Serif Gujarati", "Cinzel", serif';
    ctx.fillText(lang === "en" ? "AUSPICIOUS EVENTS" : "માંગલિક પ્રસંગો", cx, 184);

    drawDivider(ctx, cx, 224, 720);

    const events =
      lang === "en"
        ? [
            ["Ganesh Sthapana", "30-01-2027, Sat", "8:00 AM"],
            ["Mandap Muhurat", "30-01-2027, Sat", "9:00 AM"],
            ["Grahshanti", "30-01-2027, Sat", "10:00 AM"],
            ["Mameru", "30-01-2027, Sat", "2:00 PM"],
            ["Raas-Garba", "30-01-2027, Sat", "9:00 PM"],
            ["Jan Aagman", "31-01-2027, Sun", "9:30 AM"],
            ["Bhojan Samarambh", "31-01-2027, Sun", "11:00 AM"],
            ["Hast Melap", "31-01-2027, Sun", "12:00 PM"],
          ]
        : [
            ["ગણેશ સ્થાપના", "તા. ૩૦-૦૧-૨૦૨૭, શનિવાર", "સવારે ૮:૦૦ કલાકે"],
            ["મંડપ મુહૂર્ત", "તા. ૩૦-૦૧-૨૦૨૭, શનિવાર", "સવારે ૯:૦૦ કલાકે"],
            ["ગ્રહશાંતિ", "તા. ૩૦-૦૧-૨૦૨૭, શનિવાર", "સવારે ૧૦:૦૦ કલાકે"],
            ["મામેરૂ", "તા. ૩૦-૦૧-૨૦૨૭, શનિવાર", "બપોરે ૨:૦૦ કલાકે"],
            ["રાસ-ગરબા", "તા. ૩૦-૦૧-૨૦૨૭, શનિવાર", "રાત્રીના ૯:૦૦ કલાકે"],
            ["જાન આગમન", "તા. ૩૧-૦૧-૨૦૨૭, રવિવાર", "સવારે ૯:૩૦ કલાકે"],
            ["ભોજન સમારંભ", "તા. ૩૧-૦૧-૨૦૨૭, રવિવાર", "સવારે ૧૧:૦૦ કલાકે"],
            ["હસ્ત મેળાપ", "તા. ૩૧-૦૧-૨૦૨૭, રવિવાર", "બપોરે ૧૨:૦૦ કલાકે"],
          ];

    // 2 columns x 4 rows clean luxury layout
    const colX = [295, 729];
    const startY = 278;
    const rowH = 225;

    events.forEach((ev, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const x = colX[col];
      const y = startY + row * rowH;

      // Silver card box
      ctx.fillStyle = idx === 7 ? "rgba(158, 19, 36, 0.08)" : "rgba(255, 255, 255, 0.85)";
      ctx.strokeStyle = idx === 7 ? "#9e1324" : "#c5cbd3";
      ctx.lineWidth = idx === 7 ? 3 : 2;
      ctx.beginPath();
      ctx.roundRect(x - 190, y, 380, 190, 18);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "#9e1324";
      ctx.font = '700 32px "Noto Serif Gujarati", sans-serif';
      ctx.fillText("❖ " + ev[0] + " ❖", x, y + 60);

      ctx.fillStyle = "#2a181b";
      ctx.font = '600 24px "Noto Sans Gujarati", sans-serif';
      ctx.fillText(ev[1], x, y + 110);

      ctx.fillStyle = "#740b18";
      ctx.font = '700 25px "Noto Sans Gujarati", sans-serif';
      ctx.fillText(ev[2], x, y + 154);
    });

    // Venue Footer Box
    drawDivider(ctx, cx, 1208, 720);
    ctx.fillStyle = "#9e1324";
    ctx.font = '700 30px "Noto Serif Gujarati", sans-serif';
    ctx.fillText(
      lang === "en" ? "❖ SHUBH LAGNA STHAL (VENUE) ❖" : "❖ શુભ લગ્ન સ્થળ ❖",
      cx,
      1265
    );

    ctx.fillStyle = "#2a181b";
    ctx.font = '700 30px "Noto Sans Gujarati", sans-serif';
    ctx.fillText(
      lang === "en"
        ? "Mu. Dholi, Ta.Po. Lunawada, Dist. Mahisagar"
        : "મુ. ધોળી, તા.પો. લુણાવાડા, જિ. મહીસાગર",
      cx,
      1320
    );

    return c;
  }

  function renderBackCover(lang) {
    const c = createCanvas();
    const ctx = c.getContext("2d");
    drawPaperBase(ctx);
    drawSilverRedFrame(ctx);

    const cx = TEX_W / 2;
    ctx.textAlign = "center";

    // Silver Medallion Monogram
    ctx.save();
    ctx.translate(cx, 400);
    const silverGrad = ctx.createLinearGradient(-140, -140, 140, 140);
    silverGrad.addColorStop(0, "#ffffff");
    silverGrad.addColorStop(0.5, "#b8bec8");
    silverGrad.addColorStop(1, "#e5e7eb");
    ctx.fillStyle = silverGrad;
    ctx.beginPath();
    ctx.arc(0, 0, 140, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#9e1324";
    ctx.lineWidth = 6;
    ctx.stroke();

    ctx.fillStyle = "#740b18";
    ctx.font = '700 66px "Cinzel", serif';
    ctx.fillText("N ♥ H", 0, 24);
    ctx.restore();

    drawDivider(ctx, cx, 610, 480);

    ctx.fillStyle = "#9e1324";
    ctx.font = '700 36px "Noto Serif Gujarati", serif';
    ctx.fillText(lang === "en" ? "INVITED BY" : "નિમંત્રક :-", cx, 690);

    ctx.fillStyle = "#2a181b";
    ctx.font = '700 34px "Noto Sans Gujarati", sans-serif';
    ctx.fillText(
      lang === "en" ? "Shri Patel Jayeshbhai Vadilal" : "શ્રી પટેલ જયેશભાઈ વાડીલાલ",
      cx,
      760
    );
    ctx.fillText(
      lang === "en"
        ? "A.Sau. Patel Shilpaben Jayeshbhai"
        : "અ.સૌ. પટેલ શિલ્પાબેન જયેશભાઈ",
      cx,
      820
    );

    drawDivider(ctx, cx, 900, 420);

    ctx.fillStyle = "#655256";
    ctx.font = '600 28px "Noto Sans Gujarati", sans-serif';
    ctx.fillText(
      lang === "en" ? "Shubh Sthal (Venue)" : "શુભ સ્થળ",
      cx,
      965
    );
    ctx.fillStyle = "#740b18";
    ctx.font = '700 30px "Noto Sans Gujarati", sans-serif';
    ctx.fillText(
      lang === "en"
        ? "Mu. Dholi, Ta.Po. Lunawada, Dist. Mahisagar"
        : "મુ. ધોળી, તા.પો. લુણાવાડા, જિ. મહીસાગર",
      cx,
      1020
    );

    ctx.fillStyle = "#9e1324";
    ctx.font = '600 26px "Noto Serif Gujarati", serif';
    ctx.fillText(
      lang === "en"
        ? "With Warm Regards & Blessings"
        : "આપના સ્નેહભર્યા આગમનની પ્રતીક્ષામાં...",
      cx,
      1235
    );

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
    createTextures(THREE, lang = "gu") {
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
        frontCover: makeTex(renderFrontCover(lang)),
        insideLeft: makeTex(renderInsideLeft(lang)),
        insideRight: makeTex(renderInsideRight(lang)),
        backCover: makeTex(renderBackCover(lang)),
        bumpMap: bump,
      };
    },
  };
})(window);
