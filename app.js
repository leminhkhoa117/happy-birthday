/* ============================================================
   Birthday Cake — app.js
   Reusable: doi ten/loi chuc trong config.js (hoac ?name=... tren URL)
   ============================================================ */
(function () {
  "use strict";

  var cfg = window.BIRTHDAY_CONFIG || {};
  var params = new URLSearchParams(window.location.search);

  function cleanName(raw, fallback) {
    if (raw === null || raw === undefined) return fallback;
    var s = String(raw).replace(/[\u0000-\u001F\u007F]/g, " ").replace(/\s+/g, " ").trim();
    if (s.length > 40) s = s.slice(0, 40).trim();
    return s || fallback;
  }
  function escapeHtml(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  var cfgName = cleanName(cfg.celebrantName, "bạn");
  var name = cleanName(params.get("name"), "") || cleanName(params.get("ten"), cfgName);
  var sender = cleanName(params.get("from"), "") || cleanName(params.get("tu"), cleanName(cfg.senderName, ""));

  function replaceName(text) {
    if (!text) return text;
    var out = text;
    if (out.indexOf("{name}") !== -1) out = out.split("{name}").join(name);
    if (cfgName && cfgName !== name) out = out.split(cfgName).join(name);
    return out;
  }

  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  try {
    window.matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change", function (e) {
      reducedMotion = e.matches;
      if (e.matches) {
        if (typeof particles !== "undefined") particles.length = 0;
        if (window.gsap) window.gsap.globalTimeline.timeScale(0);
      } else if (window.gsap) {
        window.gsap.globalTimeline.timeScale(1);
      }
    });
  } catch (err) { /* trinh duyet cu khong sao */ }
  var G = window.gsap || null;
  function canAnimate() { return !!G && !reducedMotion; }

  function $(id) { return document.getElementById(id); }

  /* ---------- Du lieu cac lua chon ---------- */
  var SHAPES = {
    round:  { name: "Tròn cổ điển",   desc: "Mềm mại, tròn đầy, dễ thương", chip: "#FF8FAB", rx: 30 },
    square: { name: "Vuông bo góc",   desc: "Gọn gàng mà vẫn thật xinh",    chip: "#FFD166", rx: 10 },
    heart:  { name: "Trái tim",       desc: "Ngọt ngào nhất trong các kiểu", chip: "#E63946" },
    oval:   { name: "Bầu dục mềm mại", desc: "Bo tròn thanh thoát, dịu dàng", chip: "#7FC8F8" }
  };
  var FLAVORS = {
    vanilla:    { name: "Vani thơm",     desc: "Thơm dịu, béo nhẹ, rất dễ ăn", sponge: "#FBE3AC", spongeDark: "#EFBE6E", icing: "#FFAFCC", chip: "#EFBE6E" },
    chocolate:  { name: "Sô-cô-la đậm",  desc: "Đậm đà, thơm lừng mùi ca cao", sponge: "#9C6B4A", spongeDark: "#74492E", icing: "#5B3423", chip: "#9C6B4A" },
    strawberry: { name: "Dâu tây hồng",  desc: "Hồng ngọt, thơm mùi dâu tươi", sponge: "#F9B7C9", spongeDark: "#F28CA6", icing: "#FFF3D6", chip: "#F28CA6" },
    matcha:     { name: "Matcha trà xanh", desc: "Xanh mát, thơm thoảng vị trà", sponge: "#B7CD8E", spongeDark: "#8FAD5F", icing: "#F4F8E4", chip: "#8FAD5F" },
    taro:       { name: "Khoai môn tím",  desc: "Tím pastel, béo thơm nhẹ nhàng", sponge: "#CDB0E8", spongeDark: "#A87FD1", icing: "#F3E9FF", chip: "#A87FD1" },
    blueberry:  { name: "Việt quất xanh", desc: "Xanh dịu, có chút chua thanh", sponge: "#B9C8EA", spongeDark: "#85A0CF", icing: "#EFF4FF", chip: "#85A0CF" }
  };
  var FILLINGS = {
    cream:     { name: "Kem sữa béo",    desc: "Béo ngậy, mịn mượt như mây",   color: "#FFDF9E", chip: "#F2D492" },
    chocolate: { name: "Sô-cô-la chảy",  desc: "Ngọt đậm, chảy ra đầy mê mẩn", color: "#6B3A26", chip: "#6B3A26" },
    berry:     { name: "Mứt dâu tây",    desc: "Chua ngọt, dậy vị dâu tươi",   color: "#FF6B8A", chip: "#FF6B8A" },
    matcha:    { name: "Kem matcha",     desc: "Xanh mát, béo nhẹ vị trà xanh", color: "#A9C68F", chip: "#A9C68F" },
    mango:     { name: "Nhân xoài vàng",  desc: "Ngọt thơm, tươi mát mùa hè",   color: "#FFB84D", chip: "#FFB84D" },
    caramel:   { name: "Caramel muối",   desc: "Ngọt mặn hài hoà, rất cuốn",    color: "#C98A4B", chip: "#C98A4B" }
  };
  var TOPPINGS = {
    strawberry: { name: "Dâu tây tươi",   desc: "Dâu đỏ mọng, nhìn là mê ngay", chip: "#E63946" },
    sprinkles:  { name: "Cốm cầu vồng",  desc: "Rực rỡ sắc màu, vui nhộn hết cỡ", chip: "#FFB703" },
    oreo:       { name: "Bánh Oreo",     desc: "Giòn tan, thơm mùi ca cao",    chip: "#3A2721" },
    cherry:     { name: "Cherry đỏ mọng", desc: "Ngọt lịm, điểm nhấn thật sang", chip: "#D62839" },
    blueberry:  { name: "Việt quất mọng", desc: "Xanh tím mát, chua nhẹ hấp dẫn", chip: "#4A6FA5" },
    kiwi:       { name: "Kiwi tươi xanh", desc: "Lát kiwi căng mọng, cực đã mắt", chip: "#7FB069" }
  };
  var CANDLES = {
    classic: { name: "Thẳng sọc màu",  desc: "Kiểu nến truyền thống muôn năm", chip: "#FF8FAB" },
    spiral:  { name: "Xoắn chéo",       desc: "Sọc chéo xoay quanh thân nến",   chip: "#7FC8F8" },
    heart:   { name: "Trái tim nhỏ",    desc: "Thân nến hình tim cực dễ thương", chip: "#E63946" },
    star:    { name: "Ngôi sao sáng",   desc: "Thân nến ngôi sao lấp lánh",     chip: "#FFB703" },
    polka:   { name: "Dài chấm bi",     desc: "Que dài mảnh, chấm bi nổi bật",  chip: "#7A63C7" }
  };
  var MAPS = { shape: SHAPES, flavor: FLAVORS, filling: FILLINGS, topping: TOPPINGS, candle: CANDLES };

  var STEPS = [
    { key: "shape",   pill: "Hình", title: "Chọn hình chiếc bánh",    subtitle: "Bắt đầu bằng hình dáng thật ưng ý cho chiếc bánh nào!", options: ["round", "square", "heart", "oval"] },
    { key: "flavor",  pill: "Cốt",  title: "Chọn cốt bánh",           subtitle: "Phần cốt bên trong — ngọt dịu hay đậm đà, cậu quyết nhé!", options: ["vanilla", "chocolate", "strawberry", "matcha", "taro", "blueberry"] },
    { key: "filling", pill: "Nhân",  title: "Chọn nhân kem ở giữa",     subtitle: "Lớp nhân nằm giữa hai tầng bánh, ngon hay không là nhờ em này!", options: ["cream", "chocolate", "berry", "matcha", "mango", "caramel"] },
    { key: "topping", pill: "Topping",   title: "Chọn topping trang trí",   subtitle: "Phủ thêm gì lên trên để chiếc bánh thật xinh nào?", options: ["strawberry", "sprinkles", "oreo", "cherry", "blueberry", "kiwi"] },
    { key: "candle",  pill: "Nến",       title: "Chọn hình dạng nến",       subtitle: "Cuối cùng — cắm nến kiểu gì để ước một điều thật đẹp?", options: ["classic", "spiral", "heart", "star", "polka"] }
  ];

  var state = { shape: "round", flavor: "vanilla", filling: "cream", topping: "strawberry", candle: "classic" };
  var stepIndex = 0;
  var maxStepReached = 0;
  var blown = false;

  /* ---------- Helper tao SVG banh ---------- */
  function heartPath(x, y, w, h) {
    var cx = x + w / 2;
    return "M " + cx + " " + (y + h) +
      " C " + (x - w * 0.05) + " " + (y + h * 0.68) + ", " + (x + w * 0.03) + " " + (y + h * 0.30) + ", " + (x + 3) + " " + (y + h * 0.16) +
      " C " + (x + 8) + " " + (y + 1) + ", " + (x + w * 0.30) + " " + (y - 5) + ", " + cx + " " + (y + h * 0.25) +
      " C " + (x + w * 0.70) + " " + (y - 5) + ", " + (x + w - 8) + " " + (y + 1) + ", " + (x + w - 3) + " " + (y + h * 0.16) +
      " C " + (x + w * 0.97) + " " + (y + h * 0.30) + ", " + (x + w + w * 0.05) + " " + (y + h * 0.68) + ", " + cx + " " + (y + h) + " Z";
  }
  function starPath(x, y, w, h) {
    var cx = x + w / 2, cy = y + h / 2, rx = w / 2, ry = h / 2;
    var d = "";
    for (var i = 0; i < 10; i++) {
      var ang = -Math.PI / 2 + i * Math.PI / 5;
      var rr = (i % 2 === 0) ? 1 : 0.52;
      var px = (cx + Math.cos(ang) * rx * rr).toFixed(1);
      var py = (cy + Math.sin(ang) * ry * rr).toFixed(1);
      d += (i === 0 ? "M " : " L ") + px + " " + py;
    }
    return d + " Z";
  }
  function layerShape(x, y, w, h, shape, fill) {
    if (shape === "heart") {
      return '<path d="' + heartPath(x, y, w, h) + '" fill="' + fill + '"/>';
    }
    if (shape === "oval") {
      return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (h / 2) + '" fill="' + fill + '"/>';
    }
    var rx = shape === "square" ? 10 : 30;
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + rx + '" fill="' + fill + '"/>';
  }
  function shapeClipContent(x, y, w, h, shape) {
    if (shape === "oval") {
      return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (h / 2) + '"/>';
    }
    var rx = shape === "square" ? 10 : 30;
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + rx + '"/>';
  }
  function seeding(seed) {
    var s = seed;
    return function () { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  }
  function strawberry(x, y, sc, rot) {
    var seeds = "";
    var pts = [[-8,2],[7,1],[-4,12],[6,13],[0,22],[-11,12],[11,11]];
    for (var i = 0; i < pts.length; i++) {
      seeds += '<ellipse cx="' + pts[i][0] + '" cy="' + pts[i][1] + '" rx="1.8" ry="2.6" fill="#FFE3EA" opacity=".9"/>';
    }
    return '<g transform="translate(' + x + ' ' + y + ') rotate(' + rot + ') scale(' + sc + ')">' +
      '<path d="M0 32 C -19 14 -21 -6 -9 -13 C -3 -16 3 -16 9 -13 C 21 -6 19 14 0 32 Z" fill="#E63946"/>' +
      '<path d="M-13 -9 Q0 -24 13 -9 Q5 -5 0 -12 Q-5 -5 -13 -9 Z" fill="#3FA97C"/>' +
      '<path d="M0 -12 Q3 -20 9 -23" stroke="#2E7D52" stroke-width="3.5" fill="none" stroke-linecap="round"/>' +
      seeds + '</g>';
  }
  function oreo(x, y, r, rot) {
    var dots = "";
    var pts = [[-0.35,-0.2],[0.3,-0.3],[0,0.05],[-0.25,0.35],[0.35,0.3]];
    for (var i = 0; i < pts.length; i++) {
      dots += '<circle cx="' + (pts[i][0] * r).toFixed(1) + '" cy="' + (pts[i][1] * r).toFixed(1) + '" r="' + (r * 0.14).toFixed(1) + '" fill="#F5E6D3"/>';
    }
    return '<g transform="translate(' + x + ' ' + y + ') rotate(' + rot + ')">' +
      '<circle cx="0" cy="0" r="' + r + '" fill="#3A2721" stroke="#241612" stroke-width="3"/>' +
      '<circle cx="0" cy="0" r="' + (r * 0.72) + '" fill="none" stroke="#F5E6D3" stroke-width="' + (r * 0.16) + '" opacity=".9"/>' +
      dots + '<path d="M ' + (-r * 0.55) + ' ' + (-r * 0.5) + ' A ' + r + ' ' + r + ' 0 0 1 ' + (-r * 0.1) + ' ' + (-r * 0.82) + '" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".55"/></g>';
  }
  function cherry(x, y, sc) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<path d="M2 -13 C 8 -23 15 -26 22 -27" stroke="#5B8C5A" stroke-width="3.5" fill="none" stroke-linecap="round"/>' +
      '<path d="M22 -27 C 27 -31 33 -30 35 -26 C 31 -21 25 -22 22 -27 Z" fill="#7ED6B2"/>' +
      '<circle cx="0" cy="0" r="16" fill="#D62839"/>' +
      '<ellipse cx="-6" cy="-6" rx="5" ry="7" fill="#fff" opacity=".55" transform="rotate(-24 -6 -6)"/></g>';
  }
  function blueberry(x, y, sc, rot) {
    return '<g transform="translate(' + x + ' ' + y + ') rotate(' + (rot || 0) + ') scale(' + sc + ')">' +
      '<circle cx="-10" cy="8" r="12" fill="#35518F"/>' +
      '<circle cx="10" cy="8" r="12" fill="#3E5FA0"/>' +
      '<circle cx="0" cy="-4" r="13" fill="#4A6FA5"/>' +
      '<path d="M0 -12 l2.6 4.6 5.2.7 -3.8 3.6.9 5.1L0 -1.2 -4.9 2 l.9 -5.1 -3.8 -3.6 5.2 -.7Z" fill="#2C3E66"/>' +
      '<ellipse cx="-4" cy="-8" rx="4" ry="2.6" fill="#fff" opacity=".65" transform="rotate(-24 -4 -8)"/>' +
      '<ellipse cx="-13" cy="4" rx="3.4" ry="2.2" fill="#fff" opacity=".55" transform="rotate(-24 -13 4)"/>' +
      '<path d="M-2 -16 Q4 -24 12 -25" stroke="#5B8C5A" stroke-width="3" fill="none" stroke-linecap="round"/></g>';
  }
  function kiwiSlice(x, y, sc, rot) {
    var seeds = "";
    for (var i = 0; i < 10; i++) {
      var a = i * Math.PI * 2 / 10;
      seeds += '<ellipse cx="' + (Math.cos(a) * 8).toFixed(1) + '" cy="' + (Math.sin(a) * 8).toFixed(1) + '" rx="1.5" ry="2.3" fill="#2B2B2B" transform="rotate(' + (a * 180 / Math.PI + 90).toFixed(0) + ' ' + (Math.cos(a) * 8).toFixed(1) + ' ' + (Math.sin(a) * 8).toFixed(1) + ')"/>';
    }
    return '<g transform="translate(' + x + ' ' + y + ') rotate(' + (rot || 0) + ') scale(' + sc + ')">' +
      '<circle cx="0" cy="0" r="17" fill="#5E8F3E"/>' +
      '<circle cx="0" cy="0" r="15" fill="#8FC16A"/>' +
      '<ellipse cx="0" cy="0" rx="7.5" ry="6.5" fill="#EDF6DE"/>' + seeds +
      '<path d="M-11 -11 A 15.5 15.5 0 0 1 6 -14" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".5"/></g>';
  }
  function sprinklesGroup(prefix, clipId, x1, x2, y1, y2) {
    /* khong clipId: ve truc tiep, khong dung clipPath */
    x1 = (x1 === undefined ? 140 : x1); x2 = (x2 === undefined ? 300 : x2);
    y1 = (y1 === undefined ? 174 : y1); y2 = (y2 === undefined ? 204 : y2);
    var rand = seeding(12345);
    var colors = ["#FF6B9D", "#FFB703", "#3FA97C", "#2F7FB8", "#E63946", "#7A63C7", "#FF8F5A"];
    var out = "";
    for (var i = 0; i < 34; i++) {
      var x = x1 + rand() * (x2 - x1);
      var y = y1 + rand() * (y2 - y1);
      var rot = Math.floor(rand() * 140 - 70);
      var col = colors[Math.floor(rand() * colors.length)];
      out += '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="11" height="4.2" rx="2.1" fill="' + col + '" transform="rotate(' + rot + ' ' + x.toFixed(1) + ' ' + y.toFixed(1) + ')"/>';
    }
    return clipId ? '<g clip-path="url(#' + clipId + ')">' + out + "</g>" : out;
  }

  function icingTopPath(x, y, w, r) {
    var drips = [16, 7, 22, 10, 18, 8, 20, 11, 17];
    var seg = w / drips.length;
    var base = y + 16;
    var d = "M " + x + " " + (y + r) +
      " A " + r + " " + r + " 0 0 1 " + (x + r) + " " + y +
      " L " + (x + w - r) + " " + y +
      " A " + r + " " + r + " 0 0 1 " + (x + w) + " " + (y + r) +
      " L " + (x + w) + " " + base;
    for (var i = drips.length - 1; i >= 0; i--) {
      var rx = x + w - seg * (drips.length - 1 - i);
      d += " Q " + (rx - seg / 2).toFixed(1) + " " + (base + drips[i]) + " " + (rx - seg).toFixed(1) + " " + base;
    }
    return d + " Z";
  }
  function bottomShadePath(x, y, w, h, r, stripH) {
    var sy = y + h - stripH;
    var inset = r > stripH ? Math.round(r - Math.sqrt(r * r - stripH * stripH)) : 0;
    return "M " + (x + inset) + " " + sy +
      " A " + r + " " + r + " 0 0 1 " + (x + r) + " " + (y + h) +
      " L " + (x + w - r) + " " + (y + h) +
      " A " + r + " " + r + " 0 0 1 " + (x + w - inset) + " " + sy + " Z";
  }
  function candlesGroup(xs, bases, tops, style, prefix) {
    var cols = ["#FF8FAB", "#7FC8F8", "#FFD166"];
    var kind = CANDLES[style] ? style : "classic";
    var pfx = prefix || "candle";
    var out = "";
    for (var i = 0; i < xs.length; i++) {
      var x = xs[i];
      var top = tops[i];
      var base = bases[i];
      var stickH = base - top;
      var col = cols[i % cols.length];
      var body = "";
      var flameBase = top - 4;
      if (kind === "spiral") {
        var clipId = pfx + "-spiral" + i;
        var stripes = "";
        for (var sy = top + 1; sy < base + 4; sy += 11) {
          stripes += '<rect x="' + (x - 11) + '" y="' + sy + '" width="22" height="5" rx="2.5" fill="#fff" opacity=".8" transform="rotate(-32 ' + x + ' ' + (sy + 2) + ')"/>';
        }
        body = '<defs><clipPath id="' + clipId + '"><rect x="' + (x - 7) + '" y="' + top + '" width="14" height="' + stickH + '" rx="6"/></clipPath></defs>' +
          '<rect x="' + (x - 7) + '" y="' + top + '" width="14" height="' + stickH + '" rx="6" fill="' + col + '"/>' +
          '<g clip-path="url(#' + clipId + ')">' + stripes + "</g>";
      } else if (kind === "heart") {
        body = '<rect x="' + (x - 3.5) + '" y="' + (top + 32) + '" width="7" height="' + Math.max(4, base - top - 32) + '" rx="3" fill="' + col + '"/>' +
          '<path d="' + heartPath(x - 19, top + 14, 38, 36) + '" fill="' + col + '" stroke="rgba(107,48,73,.28)" stroke-width="1.6"/>';
        flameBase = top + 19;
      } else if (kind === "star") {
        body = '<rect x="' + (x - 3.5) + '" y="' + (top + 29) + '" width="7" height="' + Math.max(4, base - top - 29) + '" rx="3" fill="' + col + '"/>' +
          '<path d="' + starPath(x - 17, top + 9, 34, 34) + '" fill="' + col + '" stroke="rgba(107,48,73,.28)" stroke-width="1.6" stroke-linejoin="round"/>';
        flameBase = top + 14;
      } else if (kind === "polka") {
        var tallTop = top - 14;
        var dots = "";
        var di = 0;
        for (var dy = tallTop + 9; dy < base - 2; dy += 12, di++) {
          dots += '<circle cx="' + x + '" cy="' + dy + '" r="2.2" fill="#fff" opacity=".92"/>';
          dots += '<circle cx="' + (x + (di % 2 ? -3 : 3)) + '" cy="' + (dy + 6) + '" r="1.7" fill="#fff" opacity=".75"/>';
        }
        body = '<rect x="' + (x - 5) + '" y="' + tallTop + '" width="10" height="' + (base - tallTop) + '" rx="5" fill="' + col + '"/>' + dots;
        flameBase = tallTop - 4;
      } else {
        body = '<rect x="' + (x - 6) + '" y="' + top + '" width="12" height="' + stickH + '" rx="5" fill="' + col + '"/>' +
          '<rect x="' + (x - 6) + '" y="' + (top + 13) + '" width="12" height="6" fill="#fff" opacity=".75"/>' +
          '<rect x="' + (x - 6) + '" y="' + (top + 29) + '" width="12" height="6" fill="#fff" opacity=".75"/>';
      }
      out += '<g class="candle-group">' + body +
        '<path d="M ' + x + ' ' + (flameBase + 5) + ' L ' + x + ' ' + (flameBase - 3) + '" stroke="#6B4632" stroke-width="2.5" stroke-linecap="round"/>' +
        '<g class="flame flame--' + (i + 1) + '">' +
          '<path d="M ' + x + ' ' + (flameBase - 26) + ' C ' + (x + 9) + ' ' + (flameBase - 11) + ', ' + (x + 8) + ' ' + (flameBase - 2) + ', ' + x + ' ' + flameBase + ' C ' + (x - 8) + ' ' + (flameBase - 2) + ', ' + (x - 9) + ' ' + (flameBase - 11) + ', ' + x + ' ' + (flameBase - 26) + ' Z" fill="#FFB703" stroke="#E07B39" stroke-width="1.6"/>' +
          '<path d="M ' + x + ' ' + (flameBase - 13) + ' C ' + (x + 4) + ' ' + (flameBase - 6) + ', ' + (x + 4) + ' ' + (flameBase - 2) + ', ' + x + ' ' + (flameBase - 1) + ' C ' + (x - 4) + ' ' + (flameBase - 2) + ', ' + (x - 4) + ' ' + (flameBase - 6) + ', ' + x + ' ' + (flameBase - 13) + ' Z" fill="#FFEFC0"/>' +
        "</g>" +
        '<circle class="smoke smoke--' + (i + 1) + '" cx="' + x + '" cy="' + (flameBase - 14) + '" r="7" fill="#B8A9A1" fill-opacity=".55"/>' +
        "</g>";
    }
    return out;
  }
  function toppingItems(st, prefix, heartMode) {
    if (heartMode) {
      if (st.topping === "sprinkles") return sprinklesGroup(prefix, prefix + "-heartclip", 142, 298, 164, 197);
      if (st.topping === "oreo") return oreo(164, 184, 20, -10) + oreo(220, 182, 22, 5) + oreo(276, 184, 20, 12);
      if (st.topping === "cherry") return cherry(160, 190, 1) + cherry(201, 188, 1.05) + cherry(242, 189, 1) + cherry(282, 190, 0.95);
      if (st.topping === "blueberry") return blueberry(168, 188, 1, -6) + blueberry(220, 184, 1.1, 0) + blueberry(272, 188, 1, 6);
      if (st.topping === "kiwi") return kiwiSlice(166, 190, 1, -10) + kiwiSlice(220, 186, 1.08, 12) + kiwiSlice(274, 190, 1, -6);
      return strawberry(162, 184, 0.9, -8) + strawberry(220, 180, 1, 0) + strawberry(278, 184, 0.9, 8);
    }
    if (st.topping === "sprinkles") return sprinklesGroup(prefix, prefix + "-topclip");
    if (st.topping === "oreo") {
      return oreo(160, 193, 20, -10) + oreo(220, 188, 23, 5) + oreo(280, 193, 20, 12);
    }
    if (st.topping === "cherry") {
      return cherry(156, 197, 1) + cherry(201, 190, 1.08) + cherry(242, 191, 1.02) + cherry(286, 197, 0.95);
    }
    if (st.topping === "blueberry") {
      return blueberry(162, 192, 0.95, -6) + blueberry(220, 186, 1.08, 0) + blueberry(278, 192, 0.95, 6);
    }
    if (st.topping === "kiwi") {
      return kiwiSlice(164, 194, 1, -10) + kiwiSlice(220, 188, 1.08, 12) + kiwiSlice(276, 194, 1, -6);
    }
    return strawberry(158, 186, 0.88, -8) + strawberry(220, 180, 1, 0) + strawberry(282, 186, 0.88, 8);
  }

  function heartClassicPath(x, y, w, h) {
    var cx = x + w / 2;
    return "M " + cx + " " + (y + h) +
      " C " + (x - w * 0.02) + " " + (y + h * 0.62) + ", " + (x + w * 0.02) + " " + (y + h * 0.34) + ", " + (x + 4) + " " + (y + h * 0.18) +
      " C " + (x + 8) + " " + (y + 1) + ", " + (x + w * 0.28) + " " + (y - 6) + ", " + cx + " " + (y + h * 0.28) +
      " C " + (x + w * 0.72) + " " + (y - 6) + ", " + (x + w - 8) + " " + (y + 1) + ", " + (x + w - 4) + " " + (y + h * 0.18) +
      " C " + (x + w * 0.98) + " " + (y + h * 0.34) + ", " + (x + w * 1.02) + " " + (y + h * 0.62) + ", " + cx + " " + (y + h) + " Z";
  }
  function cakeSVGSpecial(st, prefix, opts) {
    var flavor = FLAVORS[st.flavor];
    var filling = FILLINGS[st.filling];
    var hx = 105, hy = 98, hw = 230, hh = 202;
    var cx = 220;
    var heart = '<path d="' + heartClassicPath(hx, hy, hw, hh) + '" fill="' + flavor.sponge + '"/>';
    var eyeDX = 36;
    var cheekDX = 56;
    var fEyeY = 240;
    var fCheekRX = 11;
    var face =
      '<ellipse cx="' + (cx - eyeDX) + '" cy="' + fEyeY + '" rx="7.5" ry="10.5" fill="#3A2115"/>' +
      '<ellipse cx="' + (cx + eyeDX) + '" cy="' + fEyeY + '" rx="7.5" ry="10.5" fill="#3A2115"/>' +
      '<circle cx="' + (cx - eyeDX + 3) + '" cy="' + (fEyeY - 4) + '" r="2.4" fill="#fff"/>' +
      '<circle cx="' + (cx + eyeDX + 3) + '" cy="' + (fEyeY - 4) + '" r="2.4" fill="#fff"/>' +
      '<path d="M ' + (cx - 11) + ' ' + (fEyeY + 10) + ' Q ' + cx + ' ' + (fEyeY + 22) + ' ' + (cx + 11) + ' ' + (fEyeY + 10) + '" stroke="#3A2115" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      '<ellipse cx="' + (cx - cheekDX) + '" cy="' + (fEyeY + 12) + '" rx="' + fCheekRX + '" ry="7" fill="#FF8FAB" opacity=".65"/>' +
      '<ellipse cx="' + (cx + cheekDX) + '" cy="' + (fEyeY + 12) + '" rx="' + fCheekRX + '" ry="7" fill="#FF8FAB" opacity=".65"/>';
    var icingDrips = "";
    for (var i = 0; i < 8; i++) {
      icingDrips += '<circle cx="' + (130 + i * 26) + '" cy="' + (138 + (i % 2) * 6) + '" r="' + (i % 2 ? 8 : 10.5) + '" fill="' + flavor.icing + '"/>';
    }
    var fillingDrips = "";
    for (var j = 0; j < 7; j++) {
      fillingDrips += '<circle cx="' + (146 + j * 25) + '" cy="221" r="6" fill="' + filling.color + '" stroke="rgba(107,48,73,.18)" stroke-width="2"/>';
    }
    var deco = (opts && opts.noTopping) ? "" : toppingItems(st, prefix, true);
    var vb = (opts && opts.thumb) ? ((opts && opts.candles) ? "58 6 324 332" : "58 56 324 282") : "0 0 440 360";
    var svg =
      '<svg viewBox="' + vb + '" aria-hidden="true" focusable="false">' +
      '<defs><clipPath id="' + prefix + '-heartclip">' + heart + '</clipPath></defs>' +
      '<ellipse cx="220" cy="322" rx="132" ry="11" fill="#6B3049" opacity=".10"/>' +
      '<ellipse cx="220" cy="306" rx="160" ry="20" fill="#FFFFFF" stroke="#FFC9DB" stroke-width="3"/>' +
      '<ellipse cx="220" cy="300" rx="128" ry="14" fill="#FFF1F6"/>' +
      '<rect x="203" y="288" width="34" height="19" rx="7" fill="#FF8FAB"/>' +
      '<g class="layer-bottom">' + heart +
        '<g clip-path="url(#' + prefix + '-heartclip)"><rect x="95" y="282" width="250" height="20" fill="' + flavor.spongeDark + '" opacity=".5"/></g>' + face +
      '</g>' +
      '<g class="layer-filling"><g clip-path="url(#' + prefix + '-heartclip)">' +
        '<rect x="122" y="202" width="196" height="18" rx="9" fill="' + filling.color + '" stroke="rgba(107,48,73,.18)" stroke-width="2"/>' + fillingDrips +
      '</g></g>' +
      '<g class="layer-top"><g clip-path="url(#' + prefix + '-heartclip)">' +
        '<rect x="95" y="84" width="250" height="54" fill="' + flavor.icing + '"/>' + icingDrips +
      '</g></g>';
    if (opts && opts.candles) {
      var cBases = [110, 156, 110];
      var cTops = [58, 58, 58];
      svg += '<g class="layer-candles">' + candlesGroup([168, 220, 272], cBases, cTops, st.candle, prefix) + "</g>";
    }
    svg += '<g class="layer-deco">' + deco + "</g></svg>";
    return svg;
  }

  function cakeSVG(st, prefix, opts) {
    if (st.shape === "heart") return cakeSVGSpecial(st, prefix, opts);
    var showCandles = opts && opts.candles;
    var flavor = FLAVORS[st.flavor];
    var filling = FILLINGS[st.filling];
    var bx = 88, by = 222, bw = 264, bh = 76;
    var tx = 122, ty = 136, tw = 196, th = 78;
    var cx = 220;
    var bottomShape = layerShape(bx, by, bw, bh, st.shape, flavor.sponge);
    var topShape = layerShape(tx, ty, tw, th, st.shape, flavor.sponge);
    var face =
      '<ellipse cx="' + (cx - 40) + '" cy="' + (by + 36) + '" rx="7.5" ry="10.5" fill="#3A2115"/>' +
      '<ellipse cx="' + (cx + 40) + '" cy="' + (by + 36) + '" rx="7.5" ry="10.5" fill="#3A2115"/>' +
      '<circle cx="' + (cx - 37) + '" cy="' + (by + 32) + '" r="2.4" fill="#fff"/>' +
      '<circle cx="' + (cx + 43) + '" cy="' + (by + 32) + '" r="2.4" fill="#fff"/>' +
      '<path d="M ' + (cx - 11) + ' ' + (by + 47) + ' Q ' + cx + ' ' + (by + 59) + ' ' + (cx + 11) + ' ' + (by + 47) + '" stroke="#3A2115" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      '<ellipse cx="' + (cx - 62) + '" cy="' + (by + 46) + '" rx="12" ry="7.5" fill="#FF8FAB" opacity=".65"/>' +
      '<ellipse cx="' + (cx + 62) + '" cy="' + (by + 46) + '" rx="12" ry="7.5" fill="#FF8FAB" opacity=".65"/>';
    var fillingDrips = "";
    for (var i = 0; i < 6; i++) {
      fillingDrips += '<circle cx="' + (140 + i * 32) + '" cy="228" r="6.5" fill="' + filling.color + '" stroke="rgba(107,48,73,.18)" stroke-width="2"/>';
    }
    var deco = (opts && opts.noTopping) ? "" : toppingItems(st, prefix);
    var svg =
      '<svg viewBox="' + ((opts && opts.thumb) ? ((opts && opts.candles) ? "58 6 324 332" : "58 56 324 282") : "0 0 440 360") + '" aria-hidden="true" focusable="false">' +
      '<defs><clipPath id="' + prefix + '-topclip">' + shapeClipContent(tx, ty, tw, th, st.shape) + '</clipPath>' +
      '<clipPath id="' + prefix + '-btmclip">' + shapeClipContent(bx, by, bw, bh, st.shape) + "</clipPath></defs>" +
      '<ellipse cx="220" cy="322" rx="132" ry="11" fill="#6B3049" opacity=".10"/>' +
      '<ellipse cx="220" cy="306" rx="160" ry="20" fill="#FFFFFF" stroke="#FFC9DB" stroke-width="3"/>' +
      '<ellipse cx="220" cy="300" rx="128" ry="14" fill="#FFF1F6"/>' +
      '<g class="layer-bottom">' + bottomShape +
        '<g clip-path="url(#' + prefix + '-btmclip)"><path d="' + bottomShadePath(bx + 1, by + 1, bw - 2, bh - 2, st.shape === "square" ? 9 : 29, 17) + '" fill="' + flavor.spongeDark + '" opacity=".55"/></g>' +
        face +
      '</g>' +
      '<g class="layer-filling">' +
        '<rect x="104" y="210" width="232" height="18" rx="9" fill="' + filling.color + '" stroke="rgba(107,48,73,.18)" stroke-width="2"/>' + fillingDrips +
      '</g>' +
      '<g class="layer-top">' + topShape +
        '<g clip-path="url(#' + prefix + '-topclip)">' +
        '<path d="' + icingTopPath(tx + 1, ty + 1, tw - 2, st.shape === "square" ? 9 : 29) + '" fill="' + flavor.icing + '"/>' +
        '<path d="' + bottomShadePath(tx + 1, ty + 1, tw - 2, th - 2, st.shape === "square" ? 9 : 29, 15) + '" fill="' + flavor.spongeDark + '" opacity=".45"/>' +
        "</g></g>";
    if (showCandles) {
      var cBases2 = [ty, ty, ty];
      svg += '<g class="layer-candles">' + candlesGroup([178, 220, 262], cBases2, [ty - 52, ty - 52, ty - 52], st.candle, prefix) + "</g>";
    }
    svg += '<g class="layer-deco">' + deco + "</g></svg>";
    return svg;
  }

  function cakeLabel(st) {
    return "Chiếc bánh " + SHAPES[st.shape].name.toLowerCase() + ", cốt " + FLAVORS[st.flavor].name.toLowerCase() +
      ", nhân " + FILLINGS[st.filling].name.toLowerCase() + ", phủ " + TOPPINGS[st.topping].name.toLowerCase() +
      ", nến " + (CANDLES[st.candle] ? CANDLES[st.candle].name.toLowerCase() : CANDLES.classic.name.toLowerCase());
  }

  /* ---------- Man builder ---------- */
  var checkSVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12.5 9.5 18 20 6.5" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function renderPills() {
    var ol = $("stepPills");
    ol.innerHTML = "";
    STEPS.forEach(function (step, idx) {
      var li = document.createElement("li");
      var done = idx <= maxStepReached && idx !== stepIndex;
      var current = idx === stepIndex;
      var cls = "step-pill" + (current ? " is-current" : done ? " is-done" : "");
      var inner = '<span class="pill-num">' + (done ? "✓" : String(idx + 1)) + '</span><span class="pill-label">' + step.pill + "</span>";
      if (done) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = cls;
        btn.innerHTML = inner;
        btn.setAttribute("aria-label", (idx < stepIndex ? "Quay lại bước: " : "Đến bước: ") + step.pill);
        btn.addEventListener("click", function () { goStep(idx, true); });
        li.appendChild(btn);
      } else {
        var span = document.createElement("span");
        span.className = cls;
        span.innerHTML = inner;
        if (current) span.setAttribute("aria-current", "step");
        li.appendChild(span);
      }
      ol.appendChild(li);
    });
  }

  function renderPreview(animatePop) {
    var stage = $("previewStage");
    stage.classList.remove("is-blown");
    stage.innerHTML = cakeSVG(state, "preview", { candles: true, noTopping: stepIndex < 3 });
    stage.setAttribute("role", "img");
    stage.setAttribute("aria-label", stepIndex < 3 ? cakeLabel(state).replace(/, phủ .*$/, " (chưa đến bước chọn topping)") : cakeLabel(state));
    var chips = [[SHAPES[state.shape].name, SHAPES[state.shape].chip],
      [FLAVORS[state.flavor].name, FLAVORS[state.flavor].chip],
      [FILLINGS[state.filling].name, FILLINGS[state.filling].chip]];
    if (stepIndex >= 3) chips.push([TOPPINGS[state.topping].name, TOPPINGS[state.topping].chip]);
    if (stepIndex >= 4) chips.push([CANDLES[state.candle].name, CANDLES[state.candle].chip]);
    $("summaryChips").innerHTML = chips.map(function (c) {
      return '<span class="chip"><span class="chip-dot" style="background:' + c[1] + '"></span>' + c[0] + "</span>";
    }).join("");
    $("previewCaption").innerHTML =
      "Bánh <b>" + SHAPES[state.shape].name + "</b> · cốt <b>" + FLAVORS[state.flavor].name +
      "</b> · nhân <b>" + FILLINGS[state.filling].name + "</b>" +
      (stepIndex >= 3 ? " · topping <b>" + TOPPINGS[state.topping].name + "</b>" : "") +
      (stepIndex >= 4 ? " · nến <b>" + CANDLES[state.candle].name + "</b>" : "");
    if (animatePop && canAnimate()) {
      G.fromTo(stage.querySelector("svg"), { opacity: 0.45 }, { opacity: 1, duration: 0.35, ease: "power2.out", clearProps: "opacity", overwrite: "auto" });
    }
  }

  function renderOptions() {
    var step = STEPS[stepIndex];
    var grid = $("optionsGrid");
    grid.innerHTML = "";
    step.options.forEach(function (id) {
      var opt = MAPS[step.key][id];
      var previewState = { shape: state.shape, flavor: state.flavor, filling: state.filling, topping: state.topping, candle: state.candle };
      previewState[step.key] = id;
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-card" + (state[step.key] === id ? " is-selected" : "");
      btn.dataset.optionId = id;
      btn.setAttribute("role", "radio");
      btn.setAttribute("aria-checked", state[step.key] === id ? "true" : "false");
      btn.tabIndex = state[step.key] === id ? 0 : -1;
      btn.setAttribute("aria-label", opt.name + " — " + opt.desc);
      btn.innerHTML =
        '<span class="option-check">' + checkSVG + "</span>" +
        '<span class="option-thumb">' + cakeSVG(previewState, "opt" + stepIndex + "-" + id, { candles: step.key === "candle", thumb: true, noTopping: step.key !== "topping" && step.key !== "candle" }) + "</span>" +
        '<span class="option-name">' + opt.name + "</span>" +
        '<span class="option-desc">' + opt.desc + "</span>";
      btn.addEventListener("click", function () { selectOption(step.key, id, btn); });
      grid.appendChild(btn);
    });
    grid.className = "options-grid" + (step.options.length > 3 ? " options-grid--wide" : "") + (step.key === "candle" ? " options-grid--candle" : "");
  }

  function selectOption(keyName, id, btn) {
    state[keyName] = id;
    var step = STEPS[stepIndex];
    var cards = $("optionsGrid").querySelectorAll(".option-card");
    cards.forEach(function (c) {
      var sel = c.dataset.optionId === id;
      c.classList.toggle("is-selected", sel);
      c.setAttribute("aria-checked", sel ? "true" : "false");
      c.tabIndex = sel ? 0 : -1;
    });
    renderPreview(true);
    if (canAnimate() && btn) {
      btn.style.transition = "none";
      G.fromTo(btn, { scale: 0.96 }, { scale: 1, duration: 0.45, ease: "elastic.out(1, 0.5)", clearProps: "transform", overwrite: "auto",
        onComplete: function () { btn.style.transition = ""; } });
    }
  }

  function renderStep(focusTitle) {
    var step = STEPS[stepIndex];
    $("stepTitle").textContent = step.title;
    $("stepSubtitle").textContent = step.subtitle;
    $("prevBtn").disabled = stepIndex === 0;
    $("nextBtnLabel").textContent = stepIndex === STEPS.length - 1 ? "Ngắm bánh nào!" : "Tiếp tục";
    renderPills();
    renderOptions();
    renderPreview(false);
    if (canAnimate()) {
      var gridEl = $("optionsGrid");
      gridEl.classList.add("no-transition");
      G.fromTo(".option-card", { y: 22, opacity: 0, scale: 0.95 },
        { y: 0, opacity: 1, scale: 1, duration: 0.45, ease: "back.out(1.7)", stagger: 0.07, clearProps: "transform,opacity", overwrite: "auto",
          onComplete: function () { gridEl.classList.remove("no-transition"); } });
      G.fromTo("#stepTitle, #stepSubtitle", { y: 12, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.4, ease: "power2.out", stagger: 0.06, clearProps: "transform,opacity", overwrite: "auto" });
    }
    if (focusTitle) {
      document.querySelector(".builder-head").scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
      focusHeading($("stepTitle"));
    }
  }

  function goStep(idx, focusTitle) {
    stepIndex = Math.max(0, Math.min(STEPS.length - 1, idx));
    if (stepIndex > maxStepReached) maxStepReached = stepIndex;
    renderStep(focusTitle);
  }

  var pendingFocus = null;
  var pendingAssemble = null;
  var assembleTimeline = null;
  function focusHeading(el) {
    if (!el) return;
    if (canAnimate()) {
      if (pendingFocus) pendingFocus.kill();
      pendingFocus = G.delayedCall(0.55, function () {
        var scene = el.closest ? el.closest(".scene") : null;
        if (!scene || !scene.hidden) el.focus({ preventScroll: true });
      });
    } else {
      el.focus({ preventScroll: true });
    }
  }

  /* ---------- Chuyen man ---------- */
  var currentScene = "scene-intro";
  function showScene(id, focusId) {
    ["scene-intro", "scene-builder", "scene-final"].forEach(function (s) {
      $(s).hidden = s !== id;
    });
    currentScene = id;
    if (id !== "scene-builder") {
      var previewCardEl = document.querySelector(".preview-card");
      if (previewCardEl) previewCardEl.classList.remove("is-compact");
    }
    if (pendingAssemble) { pendingAssemble.kill(); pendingAssemble = null; }
    if (assembleTimeline) { assembleTimeline.kill(); assembleTimeline = null; }
    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
    if (canAnimate()) {
      G.fromTo("#" + id, { autoAlpha: 0, y: 26 }, { autoAlpha: 1, y: 0, duration: 0.55, ease: "power2.out", clearProps: "transform,visibility", overwrite: "auto" });
    }
    if (focusId) {
      focusHeading($(focusId));
    }
  }

  /* ---------- Man cuoi ---------- */
  function renderFinal() {
    blown = false;
    $("finalStage").classList.remove("is-blown");
    $("blowBtnLabel").textContent = "Thổi nến nào";
    $("blowBtn").setAttribute("aria-pressed", "false");
    $("wishText").textContent = "Nhắm mắt lại, ước một điều thật đẹp... rồi mở mắt ra nào!";
    var stage = $("finalStage");
    stage.innerHTML = cakeSVG(state, "final", { candles: true });
    stage.setAttribute("role", "img");
    stage.setAttribute("aria-label", cakeLabel(state));
    $("recipeText").innerHTML =
      "Bánh <b>" + SHAPES[state.shape].name + "</b>, cốt <b>" + FLAVORS[state.flavor].name +
      "</b>, nhân <b>" + FILLINGS[state.filling].name + "</b>, phủ <b>" + TOPPINGS[state.topping].name +
      "</b>, thắp nến <b>" + CANDLES[state.candle].name.toLowerCase() + "</b> — một chiếc bánh được làm ra dành riêng cho <b>" + escapeHtml(name) + "</b> đó!";
  }

  function assembleAnimation() {
    if (!canAnimate()) return;
    if ($("scene-final").hidden) return;
    var tl = G.timeline({ defaults: { ease: "power2.out" } });
    assembleTimeline = tl;
    tl.from("#finalStage .layer-bottom", { y: -100, autoAlpha: 0, rotation: -4, transformOrigin: "50% 50%", duration: 0.7, ease: "bounce.out" })
      .from("#finalStage .layer-filling", { scaleX: 0, autoAlpha: 0, transformOrigin: "50% 50%", duration: 0.4, ease: "back.out(2)" }, "-=0.28")
      .from("#finalStage .layer-top", { y: -120, autoAlpha: 0, rotation: 3, transformOrigin: "50% 50%", duration: 0.75, ease: "bounce.out" }, "-=0.18")
      .from("#finalStage .layer-deco > *", { scale: 0, rotation: -24, transformOrigin: "50% 50%", duration: 0.5, ease: "back.out(2.2)", stagger: 0.09 }, "-=0.35")
      .from("#finalStage .layer-candles > *", { scaleY: 0, transformOrigin: "50% 100%", duration: 0.42, ease: "back.out(1.8)", stagger: 0.09, clearProps: "transform" }, "-=0.2")
      .add(function () { burstConfetti(); }, "-=0.1");
  }

  function showFinal() {
    renderFinal();
    showScene("scene-final", "finalHeading");
    if (canAnimate()) {
      pendingAssemble = G.delayedCall(0.55, assembleAnimation);
    } else {
      burstConfetti();
    }
  }

  function toggleBlow() {
    blown = !blown;
    $("finalStage").classList.toggle("is-blown", blown);
    $("blowBtnLabel").textContent = blown ? "Thắp nến lại nào" : "Thổi nến nào";
    $("blowBtn").setAttribute("aria-pressed", blown ? "true" : "false");
    $("wishText").textContent = blown
      ? "Điều ước của " + name + " nhất định sẽ thành hiện thực!"
      : "Nhắm mắt lại, ước một điều thật đẹp... rồi mở mắt ra nào!";
    if (canAnimate()) {
      G.fromTo("#wishText", { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.45, ease: "power2.out", clearProps: "transform,opacity", overwrite: "auto" });
    }
    if (blown) {
      burstConfetti({ count: 60, power: 9 });
    }
  }

  /* ---------- Confetti tu lam ---------- */
  var confettiCanvas = $("confettiCanvas");
  var ctx = confettiCanvas.getContext("2d");
  var particles = [];
  var confettiRunning = false;
  function resizeCanvas() {
    var dpr = Math.min(2, window.devicePixelRatio || 1);
    confettiCanvas.width = Math.round(window.innerWidth * dpr);
    confettiCanvas.height = Math.round(window.innerHeight * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();

  function burstConfetti(opts) {
    if (reducedMotion) return;
    opts = opts || {};
    var count = opts.count || 110;
    var power = opts.power || 13;
    var colors = ["#FF6B9D", "#FF8FAB", "#FFD166", "#7ED6B2", "#7FC8F8", "#B8A9E8", "#FFC9DB"];
    for (var i = 0; i < count; i++) {
      var angle = Math.random() * Math.PI * 2;
      var speed = 2 + Math.random() * power * 0.55;
      particles.push({
        x: window.innerWidth * (0.5 + (Math.random() - 0.5) * 0.25),
        y: window.innerHeight * 0.32,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - power * 0.55,
        size: 6 + Math.random() * 7,
        color: colors[Math.floor(Math.random() * colors.length)],
        rot: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.25,
        circle: Math.random() > 0.6,
        life: 110 + Math.random() * 50
      });
    }
    if (!confettiRunning) {
      confettiRunning = true;
      requestAnimationFrame(confettiLoop);
    }
  }
  function confettiLoop(ts) {
    var dt = 16.7;
    if (confettiLoop._last && ts) dt = Math.min(50, ts - confettiLoop._last);
    confettiLoop._last = ts || 0;
    var f = dt / 16.7;
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    particles = particles.filter(function (pt) { return pt.life > 0 && pt.y < window.innerHeight + 30; });
    particles.forEach(function (pt) {
      pt.x += pt.vx * f;
      pt.y += pt.vy * f;
      pt.vy += 0.16 * f;
      pt.vx *= Math.pow(0.99, f);
      pt.rot += pt.vr * f;
      pt.life -= f;
      ctx.save();
      ctx.translate(pt.x, pt.y);
      ctx.rotate(pt.rot);
      ctx.globalAlpha = Math.max(0, Math.min(1, pt.life / 45));
      ctx.fillStyle = pt.color;
      if (pt.circle) {
        ctx.beginPath();
        ctx.arc(0, 0, pt.size / 2, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillRect(-pt.size / 2, -pt.size / 3, pt.size, pt.size * 0.66);
      }
      ctx.restore();
    });
    if (particles.length > 0) {
      requestAnimationFrame(confettiLoop);
    } else {
      confettiRunning = false;
      confettiLoop._last = 0;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }
  }

  /* ---------- Toast ---------- */
  var toastTimer = null;
  var toastHideTimer = null;
  function showToast(msg) {
    var toast = $("toast");
    clearTimeout(toastTimer);
    clearTimeout(toastHideTimer);
    toast.classList.remove("show");
    toast.textContent = "";
    toast.hidden = false;
    void toast.offsetWidth;
    requestAnimationFrame(function () {
      toast.textContent = msg;
      toast.classList.add("show");
    });
    toastTimer = setTimeout(function () {
      toast.classList.remove("show");
      toastHideTimer = setTimeout(function () {
        toast.hidden = true;
        toast.textContent = "";
      }, 320);
    }, 2800);
  }

  /* ---------- Nhac sinh nhat bang WebAudio (music-box) ---------- */
  var audioCtx = null;
  var musicTimer = null;
  var musicPlaying = false;
  var noteIdx = 0;
  var MELODY = [
    [392, .75], [392, .25], [440, 1], [392, 1], [523.25, 1], [493.88, 2],
    [392, .75], [392, .25], [440, 1], [392, 1], [587.33, 1], [523.25, 2],
    [392, .75], [392, .25], [783.99, 1], [659.25, 1], [523.25, 1], [493.88, 1], [440, 2],
    [698.46, .75], [698.46, .25], [659.25, 1], [523.25, 1], [587.33, 1], [523.25, 2], [0, 1]
  ];
  function playNote(freq, beats) {
    if (!audioCtx || freq === 0) return;
    var t = audioCtx.currentTime;
    var master = audioCtx.createGain();
    master.gain.value = 0.16;
    master.connect(audioCtx.destination);
    [[freq, "triangle", 1], [freq * 2, "sine", 0.35], [freq * 3, "sine", 0.1]].forEach(function (cfgN) {
      var osc = audioCtx.createOscillator();
      var g = audioCtx.createGain();
      osc.type = cfgN[1];
      osc.frequency.value = cfgN[0];
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(cfgN[2], t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.001, t + Math.max(0.5, beats * 0.42));
      osc.connect(g);
      g.connect(master);
      osc.start(t);
      osc.stop(t + beats * 0.42 + 0.15);
    });
  }
  function scheduleNext() {
    if (!musicPlaying) return;
    var note = MELODY[noteIdx % MELODY.length];
    try { playNote(note[0], note[1]); } catch (err) { /* loi am thanh thoang qua: van phat tiep not sau */ }
    noteIdx += 1;
    musicTimer = setTimeout(scheduleNext, note[1] * 420);
  }
  var musicToken = 0;
  var musicPending = false;
  function setMusicButtonUI(playing) {
    var btn = $("musicToggle");
    btn.classList.toggle("is-playing", playing);
    btn.setAttribute("aria-pressed", playing ? "true" : "false");
    btn.setAttribute("aria-label", playing ? "Tắt nhạc sinh nhật" : "Bật nhạc sinh nhật");
  }
  function ensureAudioCtx() {
    if (audioCtx) return true;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    audioCtx = new AC();
    return true;
  }
  function beginPlaying() {
    musicPending = false;
    musicPlaying = true;
    setMusicButtonUI(true);
    scheduleNext();
  }
  function stopMusic() {
    musicPlaying = false;
    musicPending = false;
    clearTimeout(musicTimer);
    if (audioCtx) {
      var suspendPromise = audioCtx.suspend();
      if (suspendPromise && suspendPromise.catch) suspendPromise.catch(function () {});
    }
    removeAutoplayListeners();
    setMusicButtonUI(false);
  }
  function resumeAudioThen(onRunning) {
    if (!audioCtx) return;
    var rp = audioCtx.resume();
    if (rp && typeof rp.then === "function") {
      rp.then(function () { if (audioCtx.state === "running") onRunning(); }).catch(function () {});
    } else if (audioCtx.state === "running") {
      onRunning();
    }
  }
  function removeAutoplayListeners() {
    window.removeEventListener("pointerdown", unlockAutoplay);
    window.removeEventListener("keydown", unlockAutoplay);
    window.removeEventListener("touchstart", unlockAutoplay);
  }
  function unlockAutoplay(e) {
    if (!musicPending) { removeAutoplayListeners(); return; }
    if (e && e.target && e.target.closest && e.target.closest("#musicToggle")) return;
    resumeAudioThen(function () {
      if (musicPending) { removeAutoplayListeners(); beginPlaying(); }
    });
  }
  function tryAutoplayMusic() {
    if (musicPlaying || musicPending) return;
    if (!ensureAudioCtx()) return;
    musicPending = true;
    window.addEventListener("pointerdown", unlockAutoplay);
    window.addEventListener("keydown", unlockAutoplay);
    window.addEventListener("touchstart", unlockAutoplay, { passive: true });
    resumeAudioThen(function () {
      if (musicPending) { removeAutoplayListeners(); beginPlaying(); }
    });
  }
  function toggleMusic() {
    musicToken += 1;
    var myToken = musicToken;
    if (musicPlaying || musicPending) {
      stopMusic();
    } else {
      if (!ensureAudioCtx()) { showToast("Trình duyệt chưa hỗ trợ phát nhạc"); return; }
      resumeAudioThen(function () {
        if (myToken === musicToken) beginPlaying();
      });
    }
  }

  /* ---------- Khoi tao & gan su kien ---------- */
  function applyTextConfig() {
    document.title = "Happy Birthday " + name + "!";
    $("introName").textContent = name;
    $("finalName").textContent = name;
    document.querySelectorAll(".celebrant-short").forEach(function (el) { el.textContent = name; });
    var intro = replaceName(cfg.introText || "");
    if (cfg.age) intro += " Tuổi mới tròn " + cfg.age + " — chúc mừng nha!";
    $("introText").textContent = intro;
    $("letterTitle").textContent = replaceName(cfg.letterTitle || "");
    var body = $("letterBody");
    body.innerHTML = "";
    (cfg.message || []).forEach(function (para) {
      var pEl = document.createElement("p");
      pEl.textContent = replaceName(para);
      body.appendChild(pEl);
    });
    $("letterSignText").textContent = cfg.signature || "";
    $("letterSender").textContent = sender ? "— " + sender : "";
  }

  $("startBtn").addEventListener("click", function () {
    stepIndex = 0;
    maxStepReached = 0;
    showScene("scene-builder");
    renderStep(false);
    burstConfetti({ count: 40, power: 10 });
    focusHeading($("stepTitle"));
  });
  $("backIntroBtn").addEventListener("click", function () { showScene("scene-intro", "introHeading"); });
  $("prevBtn").addEventListener("click", function () {
    goStep(stepIndex - 1, true);
  });
  $("nextBtn").addEventListener("click", function () {
    if (stepIndex === STEPS.length - 1) showFinal();
    else goStep(stepIndex + 1, true);
  });
  $("replayBtn").addEventListener("click", function () {
    stepIndex = 0;
    maxStepReached = 0;
    showScene("scene-builder");
    renderStep(false);
    focusHeading($("stepTitle"));
  });
  $("blowBtn").addEventListener("click", toggleBlow);
  /* Nến trên preview chỉ để trang trí; thổi nến dùng nút ở màn cuối */
  /* Thổi/thắp nến dùng nút "Thổi nến nào" để truy cập bàn phím đầy đủ */
  $("musicToggle").addEventListener("click", toggleMusic);
  function slugifyName(s) {
    var slug = String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
    return slug || "ban";
  }
  function playFlash() {
    var flash = $("flashOverlay");
    if (!flash) return;
    flash.classList.remove("flash-run");
    void flash.offsetWidth;
    flash.classList.add("flash-run");
  }
  function buildDancingFontCSS() {
    var cssUrl = "https://fonts.googleapis.com/css2?family=Dancing+Script:wght@600;700&display=swap";
    return fetch(cssUrl).then(function (r) { return r.text(); }).then(function (css) {
      var blocks = css.match(/\/\*[^*]+\*\/\s*@font-face\s*\{[^}]+\}/g) || [];
      var kept = blocks.filter(function (b) { return /\/\*\s*(vietnamese|latin)\s*\*\//.test(b); });
      var jobs = kept.map(function (block) {
        var m = block.match(/url\((https:[^)]+)\)/);
        if (!m) return Promise.resolve(block);
        return fetch(m[1]).then(function (r) { return r.blob(); }).then(function (blob) {
          return new Promise(function (resolve, reject) {
            var fr = new FileReader();
            fr.onload = function () { resolve(block.replace(m[1], fr.result)); };
            fr.onerror = reject;
            fr.readAsDataURL(blob);
          });
        });
      });
      return Promise.all(jobs).then(function (parts) { return parts.join("\n"); });
    });
  }
  $("exportBtn").addEventListener("click", function () {
    var btn = $("exportBtn");
    if (!window.htmlToImage) {
      showToast("Chưa tải được thư viện xuất ảnh — hãy kiểm tra kết nối mạng rồi thử lại");
      return;
    }
    playFlash();
    btn.disabled = true;
    var node = $("scene-final");
    var decorClone = null;
    function cleanupExport() {
      if (cakeCard) {
        cakeCard.style.marginLeft = "";
        cakeCard.style.marginRight = "";
        cakeCard.style.justifySelf = "";
      }
      if (decorClone && decorClone.parentNode) decorClone.parentNode.removeChild(decorClone);
      node.style.position = "";
      node.style.zIndex = "";
      btn.disabled = false;
    }
    var cakeCard = document.querySelector(".final-cake-card");
    if (cakeCard) {
      cakeCard.style.marginLeft = "auto";
      cakeCard.style.marginRight = "auto";
      cakeCard.style.justifySelf = "center";
    }
    var decor = document.querySelector(".bg-decor");
    if (decor) {
      decorClone = decor.cloneNode(true);
      decorClone.className = "bg-decor export-decor-clone";
      decorClone.style.cssText = "position:absolute;inset:0;height:100%;overflow:hidden;pointer-events:none;z-index:-1;";
      node.style.position = "relative";
      node.style.zIndex = "0";
      node.insertBefore(decorClone, node.firstChild);
    }
    var fontsReady = (document.fonts && document.fonts.ready) ? document.fonts.ready : Promise.resolve();
    var dancingPromise = Promise.race([
      buildDancingFontCSS().catch(function () { return ""; }),
      new Promise(function (resolve) { setTimeout(function () { resolve(""); }, 8000); })
    ]);
    var exportPromise = Promise.resolve(fontsReady).then(function () {
      return dancingPromise;
    }).then(function (dancingCss) {
      return window.htmlToImage.toJpeg(node, {
        quality: 0.92,
        pixelRatio: 2,
        embedFonts: true,
        fontEmbedCSS: dancingCss || undefined,
        backgroundColor: "#FFF6EC",
        margin: 48,
        filter: function (n) {
          if (n.id === "musicToggle" || n.id === "confettiCanvas" || n.id === "toast" || n.id === "flashOverlay" || n.id === "exportBtn") return false;
          if (n.classList && n.classList.contains("skip-link")) return false;
          return true;
        }
      });
    });
    var timeoutPromise = new Promise(function (_, reject) {
      setTimeout(function () { reject(new Error("export-timeout")); }, 25000);
    });
    Promise.race([exportPromise, timeoutPromise]).then(function (dataUrl) {
      cleanupExport();
      var a = document.createElement("a");
      a.href = dataUrl;
      a.download = "sinh-nhat-" + slugifyName(name) + ".jpg";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      showToast("Đã tải ảnh sinh nhật xuống rồi nè!");
    }).catch(function () {
      cleanupExport();
      showToast("Xuất ảnh chưa được — cậu thử lại sau nhé");
    });
  });

  // Điều hướng phím mũi tên trong nhóm lựa chọn (radio pattern)
  $("optionsGrid").addEventListener("keydown", function (e) {
    var card = e.target.closest ? e.target.closest(".option-card") : null;
    if (!card) return;
    var cards = $("optionsGrid").querySelectorAll(".option-card");
    var idx = Array.prototype.indexOf.call(cards, card);
    var nextIdx = null;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") nextIdx = (idx + 1) % cards.length;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") nextIdx = (idx - 1 + cards.length) % cards.length;
    else if (e.key === "Home") nextIdx = 0;
    else if (e.key === "End") nextIdx = cards.length - 1;
    else return;
    e.preventDefault();
    cards[nextIdx].focus();
    cards[nextIdx].click();
  });

  var previewCard = document.querySelector(".preview-card");
  function updateCompact() {
    if (currentScene !== "scene-builder" || !previewCard) return;
    var y = window.scrollY;
    var isCompact = previewCard.classList.contains("is-compact");
    if (!isCompact && y > 160) previewCard.classList.add("is-compact");
    else if (isCompact && y < 110) previewCard.classList.remove("is-compact");
  }
  window.addEventListener("scroll", updateCompact, { passive: true });
  window.addEventListener("resize", updateCompact);
  window.addEventListener("orientationchange", updateCompact);
  window.addEventListener("pageshow", updateCompact);

  applyTextConfig();
  renderStep(false);
  renderFinal();
  tryAutoplayMusic();

  if (canAnimate()) {
    G.fromTo(document.querySelectorAll(".float-in:not(.intro-cake-icon):not(.sticker)"), { y: 28, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, ease: "back.out(1.6)", stagger: 0.09, delay: 0.15, clearProps: "transform,opacity", overwrite: "auto" });
  }
})();
