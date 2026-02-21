// ==============================
// Year Progress (Balanced Medium + Airy + Header aligned to dot grid)
// ==============================

// ---------- Colors ----------
const WIDGET_BG_COLOR = Color.dynamic(new Color("#f2f2f7"), new Color("#141414"))
const TEXT_COLOR      = Color.dynamic(new Color("#1c1c1e"), new Color("#ffffff"))
const SUBTEXT_COLOR   = Color.dynamic(new Color("#8e8e93"), new Color("#8e8e93"))

const DOT_TODAY_COLOR  = Color.dynamic(new Color("#ff9500"), new Color("#ff9f0a"))
const DOT_PASSED_COLOR = Color.dynamic(new Color("#f0f0f5"), new Color("#5a5a5e"))
const DOT_FUTURE_COLOR = Color.dynamic(new Color("#1c1c1e"), new Color("#ffffff"))

// ---------- Date ----------
const now = new Date()
const year = now.getFullYear()
const isLeap = (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)
const totalDays = isLeap ? 366 : 365

const start = new Date(year, 0, 0)
const diff = now - start + ((start.getTimezoneOffset() - now.getTimezoneOffset()) * 60 * 1000)
const dayOfYear = Math.floor(diff / (1000 * 60 * 60 * 24))
const percentage = (dayOfYear / totalDays * 100).toFixed(1)

const widgetFamily = config.widgetFamily || "medium"

// ---------- Widget ----------
let widget = new ListWidget()
widget.backgroundColor = WIDGET_BG_COLOR

if (widgetFamily === "small") createSmallWidget(widget)
else if (widgetFamily === "large") createLargeWidget(widget)
else createMediumWidget(widget)

Script.setWidget(widget)
Script.complete()

if (widgetFamily === "small") widget.presentSmall()
else if (widgetFamily === "large") widget.presentLarge()
else widget.presentMedium()

// ==============================
// SMALL
// ==============================
function createSmallWidget(widget) {
  widget.setPadding(0, 0, 0, 0)

  let stack = widget.addStack()
  stack.layoutVertically()
  stack.centerAlignContent()

  stack.addSpacer()

  let percentText = stack.addText(percentage + "%")
  percentText.font = Font.boldSystemFont(32)
  percentText.textColor = TEXT_COLOR
  percentText.centerAlignText()

  stack.addSpacer(6)

  let countText = stack.addText(dayOfYear + " / " + totalDays)
  countText.font = new Font("Menlo", 13)
  countText.textColor = SUBTEXT_COLOR
  countText.centerAlignText()

  stack.addSpacer(10)

  let barImg = createMiniProgressBar(dayOfYear, totalDays)
  let bar = stack.addImage(barImg)
  bar.imageSize = new Size(110, 6)
  bar.cornerRadius = 3

  stack.addSpacer()
}

// ==============================
// MEDIUM (✅ fix: better vertical balance)
// ==============================
function createMediumWidget(widget) {
  // ✅ Medium 统一 padding，略大一点更稳
  const PAD = 22
  widget.setPadding(PAD, PAD, PAD, PAD)

  // ✅ Medium 专用：顶部/底部呼吸（顶部稍多、底部少一点）
  const TOP_BREATH = 10
  const BOTTOM_BREATH = 6

  // ---- Grid layout (airy) ----
  const maxHeight = 122       // ✅ 比 125 略收一点，避免“下半截虚空”
  const colsMin = 25
  const colsMax = 38
  const minGap = 4
  const widthHint = 295

  const layout = pickBestGridLayout({
    total: totalDays,
    width: widthHint,
    maxHeight,
    minGap,
    colsMin,
    colsMax,
    shrink: 1
  })

  const img = drawDots({
    total: totalDays,
    current: dayOfYear,
    cols: layout.cols,
    dotSize: layout.dotSize,
    gap: layout.gap
  })

  widget.addSpacer(TOP_BREATH)

  // ✅ 居中行（内容块=gridW）
  let centerRow = widget.addStack()
  centerRow.layoutHorizontally()
  centerRow.addSpacer()

  let content = centerRow.addStack()
  content.layoutVertically()
  content.size = new Size(layout.gridW, 0)

  centerRow.addSpacer()

  // ---- Header（左右边界=点阵边界）----
  let header = content.addStack()
  header.layoutHorizontally()
  header.centerAlignContent()

  let yearText = header.addText(year + "")
  yearText.font = new Font("Menlo-Bold", 14)
  yearText.textColor = TEXT_COLOR

  header.addSpacer()

  let daysText = header.addText(dayOfYear + "/" + totalDays + " days")
  daysText.font = new Font("Menlo", 13)
  daysText.textColor = SUBTEXT_COLOR

  // ✅ 关键：标题和点阵拉开距离（你截图里这里最挤）
  content.addSpacer(6)

  // ---- Dots（在 maxHeight 内垂直居中）----
  let dotsWrap = content.addStack()
  dotsWrap.layoutVertically()
  dotsWrap.size = new Size(layout.gridW, maxHeight)

  dotsWrap.addSpacer()

  let imgView = dotsWrap.addImage(img)
  imgView.imageSize = new Size(layout.gridW, layout.gridH)

  dotsWrap.addSpacer()

  widget.addSpacer(BOTTOM_BREATH)
}

// ==============================
// LARGE (保持你现在的观感)
// ==============================
function createLargeWidget(widget) {
  const PAD = 26
  widget.setPadding(PAD, PAD, PAD, PAD)

  const TOP_BREATH = 6
  const BOTTOM_BREATH = 6

  const maxHeight = 260
  const colsMin = 18
  const colsMax = 28
  const minGap = 5
  const widthHint = 295

  const layout = pickBestGridLayout({
    total: totalDays,
    width: widthHint,
    maxHeight,
    minGap,
    colsMin,
    colsMax,
    shrink: 1
  })

  const img = drawDots({
    total: totalDays,
    current: dayOfYear,
    cols: layout.cols,
    dotSize: layout.dotSize,
    gap: layout.gap
  })

  widget.addSpacer(TOP_BREATH)

  let centerRow = widget.addStack()
  centerRow.layoutHorizontally()
  centerRow.addSpacer()

  let content = centerRow.addStack()
  content.layoutVertically()
  content.size = new Size(layout.gridW, 0)

  centerRow.addSpacer()

  let header = content.addStack()
  header.layoutHorizontally()
  header.centerAlignContent()

  let yearText = header.addText(year + "")
  yearText.font = new Font("Menlo-Bold", 18)
  yearText.textColor = TEXT_COLOR

  header.addSpacer()

  let daysText = header.addText(dayOfYear + "/" + totalDays + " days")
  daysText.font = new Font("Menlo", 16)
  daysText.textColor = SUBTEXT_COLOR

  content.addSpacer(14)

  let dotsWrap = content.addStack()
  dotsWrap.layoutVertically()
  dotsWrap.size = new Size(layout.gridW, maxHeight)

  dotsWrap.addSpacer()

  let imgView = dotsWrap.addImage(img)
  imgView.imageSize = new Size(layout.gridW, layout.gridH)

  dotsWrap.addSpacer()

  widget.addSpacer(BOTTOM_BREATH)
}

// ==============================
// Helper: Pick Best Grid (Airy tuning via minGap + shrink)
// ==============================
function pickBestGridLayout({ total, width, maxHeight, minGap, colsMin, colsMax, shrink = 0 }) {
  let best = null

  for (let cols = colsMin; cols <= colsMax; cols++) {
    const rows = Math.ceil(total / cols)

    let dotMax = Math.floor((width - minGap * (cols - 1)) / cols) - shrink
    if (dotMax < 2) continue

    for (let dotSize = dotMax; dotSize >= 2; dotSize--) {
      const gap = (width - cols * dotSize) / (cols - 1)
      if (gap < minGap) continue

      const gridH = rows * dotSize + (rows - 1) * gap
      if (gridH > maxHeight) continue

      const gridW = cols * dotSize + (cols - 1) * gap
      const score = dotSize * 100000 + Math.floor(gridH * 100) + cols

      if (!best || score > best.score) {
        best = { score, cols, rows, dotSize, gap, gridW, gridH }
      }
      break
    }
  }

  if (!best) {
    const cols = colsMax
    const rows = Math.ceil(total / cols)
    const dotSize = 2
    const gap = minGap
    const gridW = cols * dotSize + (cols - 1) * gap
    const gridH = rows * dotSize + (rows - 1) * gap
    best = { score: 0, cols, rows, dotSize, gap, gridW, gridH }
  }

  return best
}

// ==============================
// Helper: Draw Dots (image width = grid width)
// ==============================
function drawDots({ total, current, cols, dotSize, gap }) {
  const rows = Math.ceil(total / cols)
  const totalCells = rows * cols

  const gridW = cols * dotSize + (cols - 1) * gap
  const gridH = rows * dotSize + (rows - 1) * gap

  let ctx = new DrawContext()
  ctx.size = new Size(gridW, gridH)
  ctx.opaque = false
  ctx.respectScreenScale = true

  for (let i = 1; i <= totalCells; i++) {
    const index = i - 1
    const col = index % cols
    const row = Math.floor(index / cols)

    const x = col * (dotSize + gap)
    const y = row * (dotSize + gap)

    const rect = new Rect(x, y, dotSize, dotSize)
    const path = new Path()
    path.addEllipse(rect)
    ctx.addPath(path)

    if (i > total) ctx.setFillColor(DOT_FUTURE_COLOR)
    else if (i < current) ctx.setFillColor(DOT_PASSED_COLOR)
    else if (i === current) ctx.setFillColor(DOT_TODAY_COLOR)
    else ctx.setFillColor(DOT_FUTURE_COLOR)

    ctx.fillPath()
  }

  return ctx.getImage()
}

// ==============================
// Helper: Mini Bar
// ==============================
function createMiniProgressBar(current, total) {
  const ctxWidth = 400
  const ctxHeight = 24
  const progress = current / total

  let ctx = new DrawContext()
  ctx.size = new Size(ctxWidth, ctxHeight)
  ctx.opaque = false
  ctx.respectScreenScale = true

  let bgPath = new Path()
  bgPath.addRoundedRect(new Rect(0, 0, ctxWidth, ctxHeight), ctxHeight / 2, ctxHeight / 2)
  ctx.addPath(bgPath)
  ctx.setFillColor(DOT_FUTURE_COLOR)
  ctx.fillPath()

  let pWidth = ctxWidth * progress
  if (pWidth < ctxHeight && pWidth > 0) pWidth = ctxHeight

  if (pWidth > 0) {
    let pPath = new Path()
    pPath.addRoundedRect(new Rect(0, 0, pWidth, ctxHeight), ctxHeight / 2, ctxHeight / 2)
    ctx.addPath(pPath)
    ctx.setFillColor(DOT_PASSED_COLOR)
    ctx.fillPath()
  }

  return ctx.getImage()
}