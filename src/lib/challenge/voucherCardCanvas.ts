import { VoucherCardRenderOptions } from '../../types/challenge';

function drawRoundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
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

function drawCenteredWrappedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  centerX: number,
  startY: number,
  maxWidth: number,
  lineHeight: number,
  maxLines: number
): number {
  const chars = Array.from((text || '').replace(/\s+/g, ' ').trim());
  let line = '';
  let y = startY;
  let count = 0;

  ctx.textAlign = 'center';
  for (let i = 0; i < chars.length; i++) {
    const testLine = line + chars[i];
    if (ctx.measureText(testLine).width > maxWidth && line.length > 0) {
      count += 1;
      if (count === maxLines) {
        ctx.fillText(line.slice(0, Math.max(0, line.length - 1)) + '…', centerX, y);
        return y + lineHeight;
      }
      ctx.fillText(line, centerX, y);
      line = chars[i];
      y += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line && count < maxLines) {
    ctx.fillText(line, centerX, y);
    y += lineHeight;
  }
  return y;
}

function loadImageSafe(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    if (!src) {
      resolve(null);
      return;
    }
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

/**
 * 상단 [한업 로고 + 정상 학습 완주 축하 멘트]
 * 중앙 [업로드된 금액권 바코드 이미지 (스캔 인식률 100% 보장용 흰색 여백 프레임)]
 * 하단 [한업 로고 시그니처 + 응원 메시지]
 * 고해상도 1080 x 1500 PNG 합성 렌더러
 */
export async function renderHanUpVoucherCardToCanvas(
  canvas: HTMLCanvasElement,
  options: VoucherCardRenderOptions
): Promise<void> {
  const W = 1080;
  const H = 1500;
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const fontSans =
    "'Pretendard', 'Apple SD Gothic Neo', 'Malgun Gothic', 'Noto Sans KR', sans-serif";

  const [logoImg, barcodeImg] = await Promise.all([
    loadImageSafe(options.logoImageUrl || '/images/hanup-logo-square.jpg'),
    options.barcodeImageDataUrl
      ? loadImageSafe(options.barcodeImageDataUrl)
      : Promise.resolve(null),
  ]);

  // 1. Luxury Deep Navy-Indigo Background Frame
  const bgGrad = ctx.createLinearGradient(0, 0, W, H);
  bgGrad.addColorStop(0, '#0f172a');
  bgGrad.addColorStop(0.45, '#1e1b4b');
  bgGrad.addColorStop(1, '#0f172a');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, W, H);

  // Decorative Golden Radial Highlights
  const topGlow = ctx.createRadialGradient(W / 2, 180, 30, W / 2, 180, 420);
  topGlow.addColorStop(0, 'rgba(251, 191, 36, 0.22)');
  topGlow.addColorStop(1, 'rgba(251, 191, 36, 0)');
  ctx.fillStyle = topGlow;
  ctx.fillRect(0, 0, W, 620);

  // Outer Gold Border Frame
  drawRoundRect(ctx, 36, 36, W - 72, H - 72, 44);
  ctx.strokeStyle = 'rgba(251, 191, 36, 0.45)';
  ctx.lineWidth = 3;
  ctx.stroke();

  // 2. TOP SECTION: Official HanUp Logo + Congratulations Header
  const logoSize = 96;
  const logoX = (W - logoSize) / 2;
  const logoY = 82;

  ctx.save();
  drawRoundRect(ctx, logoX, logoY, logoSize, logoSize, 24);
  ctx.clip();
  if (logoImg) {
    ctx.drawImage(logoImg, logoX, logoY, logoSize, logoSize);
  } else {
    ctx.fillStyle = '#4f46e5';
    ctx.fillRect(logoX, logoY, logoSize, logoSize);
    ctx.fillStyle = '#ffffff';
    ctx.font = `900 40px ${fontSans}`;
    ctx.textAlign = 'center';
    ctx.fillText('한업', W / 2, logoY + 62);
  }
  ctx.restore();

  drawRoundRect(ctx, logoX, logoY, logoSize, logoSize, 24);
  ctx.strokeStyle = 'rgba(251, 191, 36, 0.7)';
  ctx.lineWidth = 3;
  ctx.stroke();

  // Official Reward Ribbon Pill
  const pillW = 460;
  drawRoundRect(ctx, (W - pillW) / 2, 200, pillW, 44, 22);
  ctx.fillStyle = 'rgba(251, 191, 36, 0.16)';
  ctx.fill();
  ctx.strokeStyle = '#fbbf24';
  ctx.lineWidth = 1.8;
  ctx.stroke();

  ctx.fillStyle = '#fde68a';
  ctx.font = `800 20px ${fontSans}`;
  ctx.textAlign = 'center';
  ctx.fillText('HANUP OFFICIAL COMPLETION REWARD', W / 2, 229);

  // Main Congratulatory Title
  ctx.fillStyle = '#ffffff';
  ctx.font = `900 44px ${fontSans}`;
  drawCenteredWrappedText(
    ctx,
    options.topCongratsTitle || '🎉 정상 학습 완주를 진심으로 축하합니다!',
    W / 2,
    302,
    W - 140,
    54,
    2
  );

  // Congratulatory Subtitle (Recipient + Curriculum)
  ctx.fillStyle = '#e0e7ff';
  ctx.font = `700 24px ${fontSans}`;
  drawCenteredWrappedText(
    ctx,
    options.topCongratsSubtitle ||
      `${options.recipientName || '학습자'}님, [${options.seriesTitle}] 과정을 기한 내 성실히 완주하셨습니다.`,
    W / 2,
    404,
    W - 160,
    36,
    2
  );

  // Completion Metadata Strip
  drawRoundRect(ctx, 96, 470, W - 192, 62, 18);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
  ctx.fill();
  ctx.fillStyle = '#c7d2fe';
  ctx.font = `700 20px ${fontSans}`;
  ctx.textAlign = 'center';
  ctx.fillText(
    `수령자: ${options.recipientName || '한업 학습자'}   |   완주일: ${options.completionDateText}   |   ${
      options.graceUsedSummary || '정상 완주 인증'
    }`,
    W / 2,
    508
  );

  // 3. CENTER SECTION: High-Contrast Crisp White Barcode Voucher Mount
  const cardX = 80;
  const cardY = 564;
  const cardW = W - 160;
  const cardH = 650;

  drawRoundRect(ctx, cardX, cardY, cardW, cardH, 34);
  ctx.fillStyle = '#ffffff';
  ctx.shadowColor = 'rgba(0, 0, 0, 0.28)';
  ctx.shadowBlur = 32;
  ctx.shadowOffsetY = 12;
  ctx.fill();
  ctx.shadowColor = 'transparent';
  ctx.shadowBlur = 0;
  ctx.shadowOffsetY = 0;

  // Voucher Title Banner inside White Card
  ctx.fillStyle = '#4f46e5';
  ctx.font = `900 22px ${fontSans}`;
  ctx.textAlign = 'center';
  ctx.fillText('🎁 한업 완주 리워드 금액권', W / 2, cardY + 54);

  ctx.fillStyle = '#0f172a';
  ctx.font = `900 32px ${fontSans}`;
  ctx.fillText(options.voucherTitle || '모바일 금액권 (금액 설정 가능)', W / 2, cardY + 100);

  // Subtle dashed divider (Ticket/Coupon aesthetic)
  ctx.save();
  ctx.setLineDash([10, 8]);
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cardX + 36, cardY + 128);
  ctx.lineTo(cardX + cardW - 36, cardY + 128);
  ctx.stroke();
  ctx.restore();

  // Barcode Image Render Area (Safe white padding for 100% scanner readability)
  const boxX = cardX + 48;
  const boxY = cardY + 150;
  const boxW = cardW - 96;
  const boxH = 400;

  if (barcodeImg) {
    const scale = Math.min(boxW / barcodeImg.width, boxH / barcodeImg.height);
    const drawW = barcodeImg.width * scale;
    const drawH = barcodeImg.height * scale;
    const dx = boxX + (boxW - drawW) / 2;
    const dy = boxY + (boxH - drawH) / 2;
    ctx.drawImage(barcodeImg, dx, dy, drawW, drawH);
  } else {
    drawRoundRect(ctx, boxX, boxY, boxW, boxH, 20);
    ctx.fillStyle = '#f8fafc';
    ctx.fill();
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Illustrative barcode bars placeholder
    ctx.fillStyle = '#cbd5e1';
    const barsStart = W / 2 - 220;
    const barWidths = [6, 12, 4, 10, 6, 16, 4, 8, 14, 6, 4, 12, 8, 16, 4, 10, 6, 12, 4, 8, 14, 6, 10, 4, 12];
    let bx = barsStart;
    barWidths.forEach((bw) => {
      ctx.fillRect(bx, boxY + 115, bw, 110);
      bx += bw + 10;
    });

    ctx.fillStyle = '#64748b';
    ctx.font = `800 22px ${fontSans}`;
    ctx.textAlign = 'center';
    ctx.fillText(
      '좌측에서 상품권 바코드 이미지를 업로드하면 이 자리에 자동 합성됩니다',
      W / 2,
      boxY + 286
    );
  }

  // Optional Pin Code Display below Barcode
  if (options.voucherPinCode && options.voucherPinCode.trim()) {
    drawRoundRect(ctx, cardX + 120, cardY + 568, cardW - 240, 52, 14);
    ctx.fillStyle = '#f1f5f9';
    ctx.fill();
    ctx.fillStyle = '#0f172a';
    ctx.font = `800 24px monospace`;
    ctx.textAlign = 'center';
    ctx.fillText(options.voucherPinCode.trim(), W / 2, cardY + 602);
  } else {
    ctx.fillStyle = '#94a3b8';
    ctx.font = `600 18px ${fontSans}`;
    ctx.textAlign = 'center';
    ctx.fillText(
      '※ 매장 결제 또는 해당 앱에서 위 바코드를 스캔하여 사용해 주세요.',
      W / 2,
      cardY + 600
    );
  }

  // 4. BOTTOM SECTION: HanUp Cheer Message & Brand Signature
  ctx.fillStyle = '#fef3c7';
  ctx.font = `800 26px ${fontSans}`;
  drawCenteredWrappedText(
    ctx,
    options.bottomCheerMessage ||
      '끝까지 포기하지 않고 완주하신 노력을 진심으로 응원합니다! 앞으로도 한업과 함께 빛나는 한국어 실력을 키워가세요.',
    W / 2,
    1278,
    W - 180,
    38,
    2
  );

  // Bottom Mini Logo + HanUp Signature
  const miniSize = 42;
  const sigY = 1384;
  ctx.textAlign = 'center';
  ctx.fillStyle = '#94a3b8';
  ctx.font = `800 22px ${fontSans}`;
  ctx.fillText('한업 (HanUp) · 한국어 표준 디지털 교육 연구소', W / 2 + 24, sigY + 29);

  if (logoImg) {
    const miniX = W / 2 - 245;
    ctx.save();
    drawRoundRect(ctx, miniX, sigY, miniSize, miniSize, 10);
    ctx.clip();
    ctx.drawImage(logoImg, miniX, sigY, miniSize, miniSize);
    ctx.restore();
  }
}

export async function downloadHanUpVoucherCardPng(
  options: VoucherCardRenderOptions
): Promise<void> {
  if (typeof document === 'undefined') return;
  const canvas = document.createElement('canvas');
  await renderHanUpVoucherCardToCanvas(canvas, options);
  const dataUrl = canvas.toDataURL('image/png');
  const safeName = (options.recipientName || 'learner').replace(/[^a-zA-Z0-9가-힣_-]/g, '_');
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = `HanUp_Completion_Voucher_${safeName}.png`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
