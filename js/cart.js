// Giỏ hàng (bài tập): lưu trong localStorage dạng { mã sách: số lượng }
(function () {
  "use strict";

  function getCart() {
    try {
      return JSON.parse(localStorage.getItem("cart")) || {};
    } catch (e) {
      return {};
    }
  }
  const formatPrice = (n) => n.toLocaleString("vi-VN") + "đ";

  function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
    updateBadge();
    renderCart();
  }

  // ---------- Liên kết "Giỏ hàng" trên header ----------
  const link = document.createElement("a");
  link.href = "cart.html";
  link.className = "cart-link";
  const header = document.querySelector(".header-inner");
  if (header) header.append(link);

  function updateBadge() {
    const count = Object.values(getCart()).reduce((sum, q) => sum + q, 0);
    link.textContent = `Giỏ hàng (${count})`;
  }

  // ---------- Nút "Thêm vào giỏ" trên mỗi thẻ sách ----------
  // Gắn thêm từ bên ngoài để không phải sửa app.js
  function addButtons() {
    document.querySelectorAll(".book-card").forEach((card) => {
      if (card.querySelector(".btn-add-cart")) return;
      const button = document.createElement("button");
      button.type = "button";
      button.className = "btn-detail btn-add-cart";
      button.textContent = "Thêm vào giỏ";
      button.addEventListener("click", () => {
        const cart = getCart();
        const id = card.dataset.bookId;
        cart[id] = (cart[id] || 0) + 1;
        saveCart(cart);
        button.textContent = "Đã thêm vào giỏ";
        setTimeout(() => (button.textContent = "Thêm vào giỏ"), 1000);
      });
      card.querySelector(".book-info").append(button);
    });
  }

  // app.js vẽ lại lưới sách khi lọc/tìm kiếm nên phải theo dõi để gắn lại nút
  document.querySelectorAll(".books-grid").forEach((grid) => {
    new MutationObserver(addButtons).observe(grid, { childList: true });
  });

  // ---------- Trang giỏ hàng ----------
  const list = document.getElementById("cartList");
  const summary = document.getElementById("cartSummary");

  function renderCart() {
    if (!list) return;
    const cart = getCart();
    const items = BOOKS_DATA.filter((book) => cart[book.id] > 0);
    list.innerHTML = "";
    summary.textContent = "";

    if (items.length === 0) {
      list.innerHTML =
        '<div class="empty-state"><h2 class="empty-state-title">Giỏ hàng đang trống</h2>' +
        '<p class="empty-state-desc">Chọn sách rồi bấm "Thêm vào giỏ".</p>' +
        '<a class="btn-detail" href="books.html">Xem danh sách sách</a></div>';
      return;
    }

    items.forEach((book) => {
      const row = document.createElement("div");
      row.className = "cart-row";
      row.innerHTML = `
        <div class="cart-name"><strong>${book.title}</strong><span>${book.author}</span></div>
        <span>${book.priceFormatted}</span>
        <div class="cart-qty">
          <button type="button" data-step="-1" aria-label="Giảm số lượng">−</button>
          <span>${cart[book.id]}</span>
          <button type="button" data-step="1" aria-label="Tăng số lượng">+</button>
        </div>
        <strong class="cart-line">${formatPrice(book.price * cart[book.id])}</strong>
        <button type="button" class="cart-remove">Xóa</button>`;

      row.querySelectorAll("[data-step]").forEach((button) => {
        const step = Number(button.dataset.step);
        button.disabled = step < 0 && cart[book.id] === 1;
        button.addEventListener("click", () => {
          cart[book.id] += step;
          saveCart(cart);
        });
      });
      row.querySelector(".cart-remove").addEventListener("click", () => {
        delete cart[book.id];
        saveCart(cart);
      });
      list.append(row);
    });

    const total = items.reduce((sum, book) => sum + book.price * cart[book.id], 0);
    summary.textContent = "Tổng tiền: " + formatPrice(total);
  }

  addButtons();
  updateBadge();
  renderCart();
})();
