function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("animated-heart");
  heart.textContent = "❤️";

  // Vị trí ngẫu nhiên theo chiều ngang
  heart.style.left = Math.random() * window.innerWidth + "px";

  // Kích thước ngẫu nhiên
  heart.style.fontSize = Math.random() * 20 + 20 + "px";

  document.getElementById("heart-container").appendChild(heart);

  // Xóa trái tim sau khi animation kết thúc
  setTimeout(() => {
    heart.remove();
  }, 4000);
}

// Tạo trái tim mỗi 300ms
setInterval(createHeart, 300);
