export function autoCrop(inputCanvas) {
if (!window.cv || !window.cv.imread) {
  alert("OpenCV not loaded yet");
  return;
}



  const src = cv.imread(inputCanvas);
  const gray = new cv.Mat();
  const blurred = new cv.Mat();
  const edged = new cv.Mat();

  cv.cvtColor(src, gray, cv.COLOR_RGBA2GRAY);
  cv.GaussianBlur(gray, blurred, new cv.Size(5, 5), 0);
  cv.Canny(blurred, edged, 75, 200);

  const contours = new cv.MatVector();
  const hierarchy = new cv.Mat();
  cv.findContours(edged, contours, hierarchy, cv.RETR_LIST, cv.CHAIN_APPROX_SIMPLE);

  let biggest = null;
  let maxArea = 0;

  for (let i = 0; i < contours.size(); i++) {
    const cnt = contours.get(i);
    const peri = cv.arcLength(cnt, true);
    const approx = new cv.Mat();
    cv.approxPolyDP(cnt, approx, 0.02 * peri, true);

    if (approx.rows === 4) {
      const area = cv.contourArea(approx);
      if (area > maxArea) {
        biggest = approx;
        maxArea = area;
      }
    }
  }

  if (!biggest) {
    return { canvas: inputCanvas, warning: true };
  }

  // Convert points
  const pts = [];
  for (let i = 0; i < 4; i++) {
    pts.push({
      x: biggest.intAt(i, 0),
      y: biggest.intAt(i, 1),
    });
  }

  pts.sort((a, b) => a.y - b.y);
  const [tl, tr] = pts.slice(0, 2).sort((a, b) => a.x - b.x);
  const [bl, br] = pts.slice(2).sort((a, b) => a.x - b.x);

  const width = Math.max(
    Math.hypot(br.x - bl.x, br.y - bl.y),
    Math.hypot(tr.x - tl.x, tr.y - tl.y)
  );
  const height = Math.max(
    Math.hypot(tr.x - br.x, tr.y - br.y),
    Math.hypot(tl.x - bl.x, tl.y - bl.y)
  );

  const srcTri = cv.matFromArray(4, 1, cv.CV_32FC2, [
    tl.x, tl.y,
    tr.x, tr.y,
    br.x, br.y,
    bl.x, bl.y
  ]);

  const dstTri = cv.matFromArray(4, 1, cv.CV_32FC2, [
    0, 0,
    width, 0,
    width, height,
    0, height
  ]);

  const M = cv.getPerspectiveTransform(srcTri, dstTri);
  const dst = new cv.Mat();
  cv.warpPerspective(src, dst, M, new cv.Size(width, height));

  const outCanvas = document.createElement("canvas");
  cv.imshow(outCanvas, dst);

  src.delete(); gray.delete(); blurred.delete(); edged.delete();
  contours.delete(); hierarchy.delete(); dst.delete();

  return { canvas: outCanvas, warning: false };
}
