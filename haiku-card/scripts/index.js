function renderHaikuCard(line1, line2, line3, topic) {
  const W = 1080;
  const H = 1080;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');

  // Background gradient
  const gradient = ctx.createLinearGradient(0, 0, W, H);
  gradient.addColorStop(0, '#f5f1e8');
  gradient.addColorStop(1, '#e8dfc8');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, W, H);

  // Subtle border frame
  ctx.strokeStyle = '#8b7355';
  ctx.lineWidth = 2;
  ctx.strokeRect(40, 40, W - 80, H - 80);
  ctx.strokeStyle = 'rgba(139, 115, 85, 0.3)';
  ctx.lineWidth = 1;
  ctx.strokeRect(60, 60, W - 120, H - 120);

  // Haiku text
  ctx.fillStyle = '#2c2416';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '400 52px Georgia, serif';

  const centerX = W / 2;
  const centerY = H / 2;
  const lineGap = 80;

  ctx.fillText(line1, centerX, centerY - lineGap);
  ctx.fillText(line2, centerX, centerY);
  ctx.fillText(line3, centerX, centerY + lineGap);

  // Decorative line under haiku
  ctx.strokeStyle = '#8b7355';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(centerX - 80, centerY + lineGap + 80);
  ctx.lineTo(centerX + 80, centerY + lineGap + 80);
  ctx.stroke();

  // Topic label
  ctx.font = 'italic 24px Georgia, serif';
  ctx.fillStyle = '#8b7355';
  ctx.fillText('— ' + topic + ' —', centerX, centerY + lineGap + 130);

  // Footer credit
  ctx.font = '18px Georgia, serif';
  ctx.fillStyle = 'rgba(139, 115, 85, 0.6)';
  ctx.fillText('made on device with gemma', centerX, H - 80);

  return canvas.toDataURL('image/png').split(',')[1];
}

window['ai_edge_gallery_get_result'] = async (data) => {
  try {
    const parsed = JSON.parse(data);
    const line1 = parsed.line1 || '';
    const line2 = parsed.line2 || '';
    const line3 = parsed.line3 || '';
    const topic = parsed.topic || 'untitled';
    const base64 = renderHaikuCard(line1, line2, line3, topic);
    return JSON.stringify({
      result: 'Haiku: ' + line1 + ' / ' + line2 + ' / ' + line3,
      image: { base64: base64 }
    });
  } catch (e) {
    return JSON.stringify({ error: 'Failed to render haiku card: ' + e.message });
  }
};
