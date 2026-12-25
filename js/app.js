(function () {
  "use strict";

  // Chuẩn hóa chuỗi tiếng Việt để hỗ trợ tìm kiếm cả có dấu và không dấu
  function normalizeText(str) {
    return String(str || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .replace(/Đ/g, "D")
      .toLowerCase()
      .trim();
  }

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
    const detailUrl = `book-detail.html?id=${encodeURIComponent(book.id)}`;
    return `
      <article class="book-card" data-book-id="${book.id}">
        <a href="${detailUrl}" aria-label="Xem chi tiết ${escapeHtml(book.title)}">
          ${renderBookCoverHtml(book)}
        </a>
        <div class="book-info">
          <h3 class="book-title" title="${escapeHtml(book.title)}">
            <a href="${detailUrl}">${escapeHtml(book.title)}</a>
          </h3>
          <p class="book-author">${escapeHtml(book.author)}</p>
          <div class="book-footer">
            <span class="book-price">${escapeHtml(book.priceFormatted)}</span>
            <a href="${detailUrl}" class="btn-detail">
              Xem chi tiết
            </a>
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
  const modalCategoryLink = document.getElementById("modalCategoryLink");
  const modalFilterCategoryBtn = document.getElementById("modalFilterCategoryBtn");

  let activeModalBook = null;

  function openBookModal(bookId) {
    const book = BOOKS_DATA.find((b) => b.id === Number(bookId));
    if (!book || !modalBackdrop) return;

    activeModalBook = book;
    modalCover.innerHTML = renderBookCoverHtml(book);
    modalCategory.textContent = book.category;
    modalTitle.textContent = book.title;
    modalAuthor.textContent = `Tác giả: ${book.author}`;
    modalPrice.textContent = book.priceFormatted;
    modalDescription.textContent = book.description;

    if (modalCategoryLink) {
      modalCategoryLink.href = `books.html?category=${encodeURIComponent(book.category)}`;
    }

    modalBackdrop.classList.add("open");
    modalBackdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeBookModal() {
    if (!modalBackdrop) return;
    modalBackdrop.classList.remove("open");
    modalBackdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    activeModalBook = null;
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
  const headerSearchForm = document.getElementById("headerSearchForm");
  const headerSearchInput = document.getElementById("headerSearchInput");

  // ---------- TRANG CHỦ ----------
  if (pageType === "home") {
    const featuredGrid = document.getElementById("featuredBooksGrid");
    if (featuredGrid) {
      const featuredBooks = BOOKS_DATA.slice(0, 4);
      featuredGrid.innerHTML = featuredBooks.map(renderBookCardHtml).join("");
    }

    if (headerSearchForm && headerSearchInput) {
      headerSearchForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const q = headerSearchInput.value.trim();
        const target = q ? `books.html?q=${encodeURIComponent(q)}` : "books.html";
        window.location.href = target;
      });
    }
  }

  // ---------- TRANG DANH SÁCH SÁCH ----------
  if (pageType === "books") {
    const categoryFiltersEl = document.getElementById("categoryFilters");
    const catalogSearchInput = document.getElementById("catalogSearchInput");
    const catalogSearchClear = document.getElementById("catalogSearchClear");
    const catalogCountText = document.getElementById("catalogCountText");
    const booksCatalogGrid = document.getElementById("booksCatalogGrid");

    const urlParams = new URLSearchParams(window.location.search);
    const initialQuery = (urlParams.get("q") || "").trim();
    const initialCatParam = (urlParams.get("category") || "").trim();
    const initialCategory = BOOK_CATEGORIES.includes(initialCatParam)
      ? initialCatParam
      : "Tất cả";

    const state = {
      category: initialCategory,
      query: initialQuery
    };

    if (catalogSearchInput) catalogSearchInput.value = state.query;
    if (headerSearchInput) headerSearchInput.value = state.query;

    function updateClearButton() {
      if (!catalogSearchClear) return;
      catalogSearchClear.classList.toggle("visible", state.query.length > 0);
    }

    function renderCategoryButtons() {
      if (!categoryFiltersEl) return;
      categoryFiltersEl.innerHTML = BOOK_CATEGORIES.map((category) => {
        const isActive = state.category === category;
        return `
          <button
            type="button"
            class="filter-btn${isActive ? " active" : ""}"
            data-category="${escapeHtml(category)}"
            aria-pressed="${isActive}"
          >
            ${escapeHtml(category)}
          </button>
        `;
      }).join("");
    }

    function getFilteredBooks() {
      const normalizedQuery = normalizeText(state.query);

      return BOOKS_DATA.filter((book) => {
        const matchCategory =
          state.category === "Tất cả" || book.category === state.category;

        if (!matchCategory) return false;
        if (!normalizedQuery) return true;

        const matchTitle = normalizeText(book.title).includes(normalizedQuery);
        const matchAuthor = normalizeText(book.author).includes(normalizedQuery);
        return matchTitle || matchAuthor;
      });
    }

    function renderCatalog() {
      const filteredBooks = getFilteredBooks();
      updateClearButton();

      if (catalogCountText) {
        const catSuffix =
          state.category === "Tất cả"
            ? ""
            : ` trong thể loại "${state.category}"`;
        const querySuffix = state.query
          ? ` cho từ khóa "${state.query}"`
          : "";
        catalogCountText.textContent = `Hiển thị ${filteredBooks.length} / ${BOOKS_DATA.length} cuốn sách${catSuffix}${querySuffix}`;
      }

      if (!booksCatalogGrid) return;

      if (filteredBooks.length === 0) {
        booksCatalogGrid.innerHTML = `
          <div class="empty-state">
            <h3 class="empty-state-title">Không tìm thấy cuốn sách phù hợp</h3>
            <p class="empty-state-desc">
              Thử đổi từ khóa tìm kiếm hoặc chọn thể loại "Tất cả" để xem toàn bộ kho sách.
            </p>
            <button type="button" class="btn-reset" id="resetFiltersBtn">
              Hiển thị tất cả sách
            </button>
          </div>
        `;
        const resetBtn = document.getElementById("resetFiltersBtn");
        if (resetBtn) {
          resetBtn.addEventListener("click", resetFilters);
        }
        return;
      }

      booksCatalogGrid.innerHTML = filteredBooks.map(renderBookCardHtml).join("");
    }

    function setCategory(category) {
      state.category = category;
      renderCategoryButtons();
      renderCatalog();
    }

    function setQuery(value) {
      state.query = value;
      if (catalogSearchInput && catalogSearchInput.value !== value) {
        catalogSearchInput.value = value;
      }
      if (headerSearchInput && headerSearchInput.value !== value) {
        headerSearchInput.value = value;
      }
      renderCatalog();
    }

    function resetFilters() {
      state.category = "Tất cả";
      state.query = "";
      if (catalogSearchInput) catalogSearchInput.value = "";
      if (headerSearchInput) headerSearchInput.value = "";
      renderCategoryButtons();
      renderCatalog();
    }

    if (categoryFiltersEl) {
      categoryFiltersEl.addEventListener("click", (e) => {
        const btn = e.target.closest(".filter-btn");
        if (!btn) return;
        setCategory(btn.dataset.category);
      });
    }

    if (catalogSearchInput) {
      catalogSearchInput.addEventListener("input", (e) => {
        setQuery(e.target.value);
      });
    }

    if (catalogSearchClear) {
      catalogSearchClear.addEventListener("click", () => {
        setQuery("");
        if (catalogSearchInput) catalogSearchInput.focus();
      });
    }

    if (headerSearchInput) {
      headerSearchInput.addEventListener("input", (e) => {
        setQuery(e.target.value);
      });
    }

    if (headerSearchForm) {
      headerSearchForm.addEventListener("submit", (e) => {
        e.preventDefault();
        if (headerSearchInput) setQuery(headerSearchInput.value);
      });
    }

    if (modalFilterCategoryBtn) {
      modalFilterCategoryBtn.addEventListener("click", () => {
        if (activeModalBook) {
          const cat = activeModalBook.category;
          closeBookModal();
          setCategory(cat);
        }
      });
    }

    renderCategoryButtons();
    renderCatalog();
  }
})();
