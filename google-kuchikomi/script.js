const inputAvatarText = document.getElementById("inputAvatarText");
const inputAvatarColor = document.getElementById("inputAvatarColor");
const randomColorBtn = document.getElementById("randomColorBtn");
const inputName = document.getElementById("inputName");
const inputLocalGuide = document.getElementById("inputLocalGuide");
const inputReviewCount = document.getElementById("inputReviewCount");
const inputPhotoCount = document.getElementById("inputPhotoCount");
const starBtns = document.querySelectorAll(".star-btn");
const inputTimeNum = document.getElementById("inputTimeNum");
const inputTimeUnit = document.getElementById("inputTimeUnit");
const inputIsNew = document.getElementById("inputIsNew");
const inputComment = document.getElementById("inputComment");
const downloadBtn = document.getElementById("downloadBtn");

// プレビュー要素
const previewAvatar = document.getElementById("previewAvatar");
const previewBadge = document.getElementById("previewBadge");
const previewName = document.getElementById("previewName");
const previewMeta = document.getElementById("previewMeta");
const previewStars = document.getElementById("previewStars");
const previewTime = document.getElementById("previewTime");
const previewNewBadge = document.getElementById("previewNewBadge");
const previewComment = document.getElementById("previewComment");
const reviewCard = document.getElementById("reviewCard");

let currentRating = 1;

// ランダムカラー生成（Googleアイコン風の落ち着いた色）
const palette = [
  "#7b52ab", "#5c6bc0", "#26a69a", "#00897b",
  "#43a047", "#ef6c00", "#d81b60", "#039be5",
  "#6d4c41", "#546e7a", "#e53935", "#8e24aa"
];

function getRandomColor() {
  return palette[Math.floor(Math.random() * palette.length)];
}

// 初期カラーをランダムに設定
inputAvatarColor.value = getRandomColor();

// アイコン文字の制限（英語のみ2文字、それ以外は1文字まで）
inputAvatarText.addEventListener("input", () => {
  const val = inputAvatarText.value;
  if (/^[a-zA-Z]+$/.test(val)) {
    if (val.length > 2) {
      inputAvatarText.value = val.slice(0, 2);
    }
  } else {
    if (val.length > 1) {
      inputAvatarText.value = val.slice(0, 1);
    }
  }
  updatePreview();
});

// ランダム色ボタン
randomColorBtn.addEventListener("click", () => {
  inputAvatarColor.value = getRandomColor();
  updatePreview();
});

// 星の選択処理
starBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    currentRating = Number(btn.dataset.value);
    starBtns.forEach((b) => {
      b.classList.toggle("active", Number(b.dataset.value) <= currentRating);
    });
    updatePreview();
  });
});

// プレビュー更新関数
function updatePreview() {
  // アイコン文字・色
  previewAvatar.textContent = inputAvatarText.value || " ";
  previewAvatar.style.backgroundColor = inputAvatarColor.value;

  // 英語2文字のときは少しだけ文字サイズを調整
  if (inputAvatarText.value.length === 2) {
    previewAvatar.style.fontSize = "15px";
  } else {
    previewAvatar.style.fontSize = "18px";
  }

  // 名前
  previewName.textContent = inputName.value;

  // ローカルガイドバッジとメタ情報
  const isLocalGuide = inputLocalGuide.checked;
  previewBadge.style.display = isLocalGuide ? "flex" : "none";

  const reviewCount = inputReviewCount.value || 0;
  const photoCount = inputPhotoCount.value || 0;
  const parts = [];
  if (isLocalGuide) parts.push("ローカルガイド");
  parts.push(`${reviewCount} 件のクチコミ`);
  parts.push(`${photoCount} 枚の写真`);
  previewMeta.textContent = parts.join(" · ");

  // 星の描画
  previewStars.innerHTML = "";
  for (let i = 1; i <= 5; i++) {
    const star = document.createElement("span");
    star.textContent = "★";
    star.className = i <= currentRating ? "preview-star-filled" : "preview-star-empty";
    previewStars.appendChild(star);
  }

  // 投稿日時（数字と単位の間に必ず半角スペース）
  const timeNum = inputTimeNum.value || "1";
  const timeUnit = inputTimeUnit.value;
  previewTime.textContent = `${timeNum} ${timeUnit}`;

  // 新規バッジ
  previewNewBadge.style.display = inputIsNew.checked ? "inline-block" : "none";

  // 文章
  previewComment.textContent = inputComment.value;
}

// 入力イベントをまとめて登録
[
  inputAvatarColor,
  inputName,
  inputLocalGuide,
  inputReviewCount,
  inputPhotoCount,
  inputTimeNum,
  inputTimeUnit,
  inputIsNew,
  inputComment
].forEach((el) => {
  el.addEventListener("input", updatePreview);
  el.addEventListener("change", updatePreview);
});

// 画像として保存（google-kuchikomi-fake.png）
downloadBtn.addEventListener("click", () => {
  downloadBtn.disabled = true;
  downloadBtn.textContent = "画像を生成中...";

  html2canvas(reviewCard, {
    scale: 3, // 高画質で保存
    backgroundColor: "#ffffff"
  })
    .then((canvas) => {
      const link = document.createElement("a");
      link.download = "google-kuchikomi-fake.png";
      link.href = canvas.toDataURL("image/png");
      link.click();
    })
    .catch((err) => {
      alert("画像の保存に失敗しました。");
      console.error(err);
    })
    .finally(() => {
      downloadBtn.disabled = false;
      downloadBtn.textContent = "画像として保存 (PNG)";
    });
});

// 初回描画
updatePreview();