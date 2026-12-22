(function () {
  "use strict";

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function renderBookCoverHtml(book) {
    const { bg, accent, sub } = book.coverTheme;
    return `
      <div class="book-cover" style="background: linear-gradient(155deg, ${bg} 0%, #0f172a 100%);">
        <span class="book-cover-badge" style="color: ${sub};">${escapeHtml(book.category)}</span>
        <div class="book-cover-body">
          <div class="book-cover-title">${escapeHtml(book.title)}</div>
          <div class="book-cover-author">${escapeHtml(book.author)}</div>
        </div>
        <div class="book-cover-accent" style="background-color: ${accent};"></div>
      </div>
    `;
  }

  function renderBookCardHtml(book) {
    return `
      <article class="book-card" data-book-id="${book.id}">
        ${renderBookCoverHtml(book)}
        <div class="book-info">
          <h3 class="book-title" title="${escapeHtml(book.title)}">${escapeHtml(book.title)}</h3>
          <p class="book-author">${escapeHtml(book.author)}</p>
          <div class="book-footer">
            <span class="book-price">${escapeHtml(book.priceFormatted)}</span>
            <button type="button" class="btn-detail" data-action="detail" data-book-id="${book.id}">
              Xem chi tiết
            </button>
          </div>
        </div>
      </article>
    `;
  }

  // ==================== Modal Xem chi tiết ====================
  const modalBackdrop = document.getElementById("bookModal");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const modalCover = document.getElementById("modalCover");
  const modalCategory = document.getElementById("modalCategory");
  const modalTitle = document.getElementById("modalTitle");
  const modalAuthor = document.getElementById("modalAuthor");
  const modalPrice = document.getElementById("modalPrice");
  const modalDescription = document.getElementById("modalDescription");

  function openBookModal(bookId) {
    const book = BOOKS_DATA.find((b) => b.id === Number(bookId));
    if (!book || !modalBackdrop) return;

    modalCover.innerHTML = renderBookCoverHtml(book);
    modalCategory.textContent = book.category;
    modalTitle.textContent = book.title;
    modalAuthor.textContent = `Tác giả: ${book.author}`;
    modalPrice.textContent = book.priceFormatted;
    modalDescription.textContent = book.description;

    modalBackdrop.classList.add("open");
    modalBackdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeBookModal() {
    if (!modalBackdrop) return;
    modalBackdrop.classList.remove("open");
    modalBackdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener("click", closeBookModal);
  }
  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", (e) => {
      if (e.target === modalBackdrop) closeBookModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeBookModal();
  });

  document.addEventListener("click", (e) => {
    const detailBtn = e.target.closest('[data-action="detail"]');
    if (detailBtn) {
      openBookModal(detailBtn.dataset.bookId);
    }
  });

  // ==================== Khởi tạo theo từng trang ====================
  const pageType = document.body.dataset.page;

  // ---------- TRANG CHỦ ----------
  if (pageType === "home") {
    const featuredGrid = document.getElementById("featuredBooksGrid");
    if (featuredGrid) {
      const featuredBooks = BOOKS_DATA.slice(0, 4);
      featuredGrid.innerHTML = featuredBooks.map(renderBookCardHtml).join("");
    }
  }

  // ---------- TRANG DANH SÁCH SÁCH ----------
  if (pageType === "books") {
    const catalogCountText = document.getElementById("catalogCountText");
    const booksCatalogGrid = document.getElementById("booksCatalogGrid");

    if (catalogCountText) {
      catalogCountText.textContent = `Hiển thị ${BOOKS_DATA.length} / ${BOOKS_DATA.length} cuốn sách`;
    }
    if (booksCatalogGrid) {
      booksCatalogGrid.innerHTML = BOOKS_DATA.map(renderBookCardHtml).join("");
    }
  }
})();
