(function () {
  "use strict";

  const ASSET_DIR = "assets/images/book-detail";
  const CART_KEY = "bookstore_cart";
  const REVIEWS_KEY_PREFIX = "bookstore_reviews_";

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatRatingComma(value) {
    return Number(value || 0).toFixed(1).replace(".", ",");
  }

  function renderStarsHtml(rating, size) {
    const filledCount = Math.round(Number(rating) || 0);
    const filledSrc =
      size === 17
        ? `${ASSET_DIR}/star-filled-17.svg`
        : `${ASSET_DIR}/star-filled-16.svg`;
    const emptySrc = `${ASSET_DIR}/star-empty-16.svg`;

    let html = "";
    for (let i = 1; i <= 5; i++) {
      const src = i <= filledCount ? filledSrc : emptySrc;
      html += `<img src="${src}" width="${size}" height="${size}" alt="" />`;
    }
    return html;
  }

  function renderCoverHtml(book) {
    if (book.coverVariant === "alchemist-illustrated") {
      return `
        <div class="bd-illustrated-cover" role="img" aria-label="Bìa minh họa sách ${escapeHtml(book.title)}">
          <div class="bd-illustrated-spine" aria-hidden="true"></div>
          <p class="bd-illustrated-author">${escapeHtml(book.author)}</p>
          <p class="bd-illustrated-title"><span>Nhà</span><span>Giả Kim</span></p>
          <div class="bd-desert-scene" aria-hidden="true">
            <img class="bd-desert-layer bd-desert-bg" src="${ASSET_DIR}/alchemist-bg.svg" alt="" />
            <img class="bd-desert-layer bd-desert-sun" src="${ASSET_DIR}/alchemist-sun.svg" alt="" />
            <img class="bd-desert-layer bd-desert-distant-sand" src="${ASSET_DIR}/alchemist-distant-sand.svg" alt="" />
            <img class="bd-desert-layer bd-desert-crossing-dune" src="${ASSET_DIR}/alchemist-crossing-dune.svg" alt="" />
            <img class="bd-desert-layer bd-desert-camel" src="${ASSET_DIR}/alchemist-camel.svg" alt="" />
            <img class="bd-desert-layer bd-desert-saddle-cloth" src="${ASSET_DIR}/alchemist-saddle-cloth.svg" alt="" />
            <img class="bd-desert-layer bd-desert-traveler" src="${ASSET_DIR}/alchemist-traveler.svg" alt="" />
            <img class="bd-desert-layer bd-desert-near-dune" src="${ASSET_DIR}/alchemist-near-dune.svg" alt="" />
          </div>
        </div>
      `;
    }

    const { bg, accent, sub } = book.coverTheme;
    return `
      <div class="bd-themed-cover">
        <div class="book-cover" style="background: linear-gradient(155deg, ${bg} 0%, #0f172a 100%);">
          <span class="book-cover-badge" style="color: ${sub};">${escapeHtml(book.category)}</span>
          <div class="book-cover-body">
            <div class="book-cover-title">${escapeHtml(book.title)}</div>
            <div class="book-cover-author">${escapeHtml(book.author)}</div>
          </div>
          <div class="book-cover-accent" style="background-color: ${accent};"></div>
        </div>
      </div>
    `;
  }

  function showToast(message) {
    const toast = document.getElementById("bdToast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2800);
  }

  function getSavedUserReviews(bookId) {
    try {
      return JSON.parse(localStorage.getItem(REVIEWS_KEY_PREFIX + bookId) || "[]");
    } catch {
      return [];
    }
  }

  function saveUserReview(bookId, review) {
    const existing = getSavedUserReviews(bookId);
    existing.unshift(review);
    localStorage.setItem(REVIEWS_KEY_PREFIX + bookId, JSON.stringify(existing));
  }

  function getReviewStats(book) {
    const baseBreakdown = Object.assign(
      { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 },
      book.ratingBreakdown || {}
    );
    const userReviews = getSavedUserReviews(book.id);

    const breakdown = { ...baseBreakdown };
    let totalCount = Number(book.reviewCount || 0);
    let weightedSum =
      Number(book.rating || 0) * Number(book.reviewCount || 0);

    userReviews.forEach((rev) => {
      const stars = Math.min(5, Math.max(1, Math.round(Number(rev.rating) || 5)));
      breakdown[stars] = (breakdown[stars] || 0) + 1;
      totalCount += 1;
      weightedSum += stars;
    });

    const average = totalCount > 0 ? weightedSum / totalCount : 0;
    const allReviews = [...userReviews, ...(book.reviews || [])];

    return { breakdown, totalCount, average, allReviews };
  }

  // ==================== Load Book From Query Param ====================
  const params = new URLSearchParams(window.location.search);
  const requestedId = Number(params.get("id"));
  const book =
    BOOKS_DATA.find((b) => b.id === requestedId) || BOOKS_DATA[0];

  if (!book) return;

  document.title = `${book.title} - BOOKSTORE`;

  // Header search redirects to catalog
  const headerSearchForm = document.getElementById("headerSearchForm");
  const headerSearchInput = document.getElementById("headerSearchInput");
  if (headerSearchForm && headerSearchInput) {
    headerSearchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const q = headerSearchInput.value.trim();
      window.location.href = q
        ? `books.html?q=${encodeURIComponent(q)}`
        : "books.html";
    });
  }

  // Populate static book info
  const breadcrumbTitle = document.getElementById("bdBreadcrumbTitle");
  const coverPanel = document.getElementById("bdCoverPanel");
  const categoryBadge = document.getElementById("bdCategoryBadge");
  const titleEl = document.getElementById("bdTitle");
  const authorEl = document.getElementById("bdAuthor");
  const priceEl = document.getElementById("bdPrice");
  const stockEl = document.getElementById("bdStock");
  const descBodyEl = document.getElementById("bdDescriptionBody");
  const metaAuthorEl = document.getElementById("bdMetaAuthor");
  const metaCategoryEl = document.getElementById("bdMetaCategory");
  const metaLanguageEl = document.getElementById("bdMetaLanguage");

  if (breadcrumbTitle) breadcrumbTitle.textContent = book.title;
  if (coverPanel) coverPanel.innerHTML = renderCoverHtml(book);
  if (categoryBadge) {
    categoryBadge.textContent = book.category.toUpperCase();
    categoryBadge.href = `books.html?category=${encodeURIComponent(book.category)}`;
  }
  if (titleEl) titleEl.textContent = book.title;
  if (authorEl) authorEl.textContent = book.author;
  if (priceEl) priceEl.textContent = book.priceFormatted;

  const isInStock = book.inStock !== false;
  const maxStock = Number(book.stockCount) > 0 ? Number(book.stockCount) : 99;
  if (stockEl) {
    stockEl.classList.toggle("out-of-stock", !isInStock);
    stockEl.innerHTML = isInStock
      ? `<img src="${ASSET_DIR}/check-in-stock.svg" width="16" height="16" alt="" /><span>Còn hàng</span>`
      : `<span>Tạm hết hàng</span>`;
  }

  if (descBodyEl) {
    const paragraphs = Array.isArray(book.fullDescription) && book.fullDescription.length
      ? book.fullDescription
      : [book.description];
    descBodyEl.innerHTML = paragraphs
      .map((p) => `<p class="bd-description-text">${escapeHtml(p)}</p>`)
      .join("");
  }

  if (metaAuthorEl) metaAuthorEl.textContent = book.author;
  if (metaCategoryEl) metaCategoryEl.textContent = book.category;
  if (metaLanguageEl) metaLanguageEl.textContent = book.language || "Tiếng Việt";

  // ==================== Quantity Stepper & Add to Cart ====================
  const qtyDecreaseBtn = document.getElementById("bdQtyDecrease");
  const qtyIncreaseBtn = document.getElementById("bdQtyIncrease");
  const qtyValueEl = document.getElementById("bdQtyValue");
  const addToCartBtn = document.getElementById("bdAddToCartBtn");

  let quantity = 1;

  function updateQtyUI() {
    if (qtyValueEl) qtyValueEl.textContent = String(quantity);
    if (qtyDecreaseBtn) qtyDecreaseBtn.disabled = quantity <= 1 || !isInStock;
    if (qtyIncreaseBtn) qtyIncreaseBtn.disabled = quantity >= maxStock || !isInStock;
    if (addToCartBtn) addToCartBtn.disabled = !isInStock;
  }

  if (qtyDecreaseBtn) {
    qtyDecreaseBtn.addEventListener("click", () => {
      if (quantity > 1) {
        quantity -= 1;
        updateQtyUI();
      }
    });
  }

  if (qtyIncreaseBtn) {
    qtyIncreaseBtn.addEventListener("click", () => {
      if (quantity < maxStock) {
        quantity += 1;
        updateQtyUI();
      }
    });
  }

  if (addToCartBtn) {
    addToCartBtn.addEventListener("click", () => {
      if (!isInStock) return;
      let cart = [];
      try {
        cart = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
      } catch {
        cart = [];
      }

      const existing = cart.find((item) => item.id === book.id);
      if (existing) {
        existing.quantity += quantity;
      } else {
        cart.push({
          id: book.id,
          title: book.title,
          price: book.price,
          quantity
        });
      }
      localStorage.setItem(CART_KEY, JSON.stringify(cart));

      showToast(`Đã thêm ${quantity} cuốn "${book.title}" vào giỏ hàng`);
    });
  }

  updateQtyUI();

  // ==================== Ratings & Reviews Rendering ====================
  function renderReviewsSection() {
    const stats = getReviewStats(book);
    const avgFormatted = formatRatingComma(stats.average);

    const topStars = document.getElementById("bdTopStars");
    const topScore = document.getElementById("bdTopRatingScore");
    const topCount = document.getElementById("bdTopReviewCount");
    const summaryScore = document.getElementById("bdSummaryScore");
    const summaryStars = document.getElementById("bdSummaryStars");
    const summaryCount = document.getElementById("bdSummaryCount");
    const distList = document.getElementById("bdDistributionList");
    const reviewsList = document.getElementById("bdReviewsList");

    if (topStars) topStars.innerHTML = renderStarsHtml(stats.average, 16);
    if (topScore) topScore.textContent = `${avgFormatted}/5`;
    if (topCount) topCount.textContent = `(${stats.totalCount} đánh giá)`;

    if (summaryScore) summaryScore.textContent = avgFormatted;
    if (summaryStars) summaryStars.innerHTML = renderStarsHtml(stats.average, 17);
    if (summaryCount) summaryCount.textContent = `${stats.totalCount} đánh giá`;

    if (distList) {
      distList.innerHTML = [5, 4, 3, 2, 1]
        .map((star) => {
          const count = stats.breakdown[star] || 0;
          const pct = stats.totalCount > 0 ? ((count / stats.totalCount) * 100).toFixed(1) : "0";
          return `
            <div class="bd-dist-row">
              <span class="bd-dist-label">${star} sao</span>
              <div class="bd-dist-track" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100" aria-label="${star} sao: ${count} đánh giá">
                <div class="bd-dist-fill" style="width: ${pct}%;"></div>
              </div>
              <span class="bd-dist-count">${count}</span>
            </div>
          `;
        })
        .join("");
    }

    if (reviewsList) {
      if (stats.allReviews.length === 0) {
        reviewsList.innerHTML = `<p class="bd-review-comment">Chưa có nhận xét nào cho cuốn sách này. Hãy là người đầu tiên đánh giá!</p>`;
      } else {
        reviewsList.innerHTML = stats.allReviews
          .map(
            (review) => `
              <article class="bd-review-item">
                <div class="bd-review-head">
                  <span class="bd-reviewer-name">${escapeHtml(review.author)}</span>
                  <time class="bd-review-date">${escapeHtml(review.date)}</time>
                </div>
                <div class="bd-stars" aria-label="${Number(review.rating)} trên 5 sao">
                  ${renderStarsHtml(review.rating, 16)}
                </div>
                <p class="bd-review-comment">${escapeHtml(review.comment)}</p>
              </article>
            `
          )
          .join("");
      }
    }
  }

  renderReviewsSection();

  // ==================== Write Review Modal ====================
  const reviewModal = document.getElementById("bdReviewModal");
  const writeReviewBtn = document.getElementById("bdWriteReviewBtn");
  const reviewModalClose = document.getElementById("bdReviewModalClose");
  const reviewCancelBtn = document.getElementById("bdReviewCancelBtn");
  const reviewForm = document.getElementById("bdReviewForm");
  const starPicker = document.getElementById("bdStarPicker");
  const reviewerInput = document.getElementById("bdReviewerInput");
  const commentInput = document.getElementById("bdReviewCommentInput");
  const reviewError = document.getElementById("bdReviewError");

  let selectedStars = 5;

  function renderStarPicker() {
    if (!starPicker) return;
    starPicker.innerHTML = [1, 2, 3, 4, 5]
      .map((val) => {
        const src =
          val <= selectedStars
            ? `${ASSET_DIR}/star-filled-17.svg`
            : `${ASSET_DIR}/star-empty-16.svg`;
        return `
          <button
            type="button"
            class="bd-star-pick-btn"
            data-star="${val}"
            role="radio"
            aria-checked="${val === selectedStars}"
            aria-label="${val} sao"
          >
            <img src="${src}" width="22" height="22" alt="" />
          </button>
        `;
      })
      .join("");
  }

  function openReviewModal() {
    if (!reviewModal) return;
    selectedStars = 5;
    renderStarPicker();
    if (reviewError) reviewError.textContent = "";
    const currentUser = localStorage.getItem("currentUser");
    if (reviewerInput && !reviewerInput.value && currentUser) {
      reviewerInput.value = currentUser;
    }
    reviewModal.classList.add("open");
    reviewModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (reviewerInput) reviewerInput.focus();
  }

  function closeReviewModal() {
    if (!reviewModal) return;
    reviewModal.classList.remove("open");
    reviewModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  if (writeReviewBtn) writeReviewBtn.addEventListener("click", openReviewModal);
  if (reviewModalClose) reviewModalClose.addEventListener("click", closeReviewModal);
  if (reviewCancelBtn) reviewCancelBtn.addEventListener("click", closeReviewModal);

  if (reviewModal) {
    reviewModal.addEventListener("click", (e) => {
      if (e.target === reviewModal) closeReviewModal();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeReviewModal();
  });

  if (starPicker) {
    starPicker.addEventListener("click", (e) => {
      const btn = e.target.closest(".bd-star-pick-btn");
      if (!btn) return;
      selectedStars = Number(btn.dataset.star) || 5;
      renderStarPicker();
    });
  }

  if (reviewForm) {
    reviewForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const author = (reviewerInput ? reviewerInput.value : "").trim();
      const comment = (commentInput ? commentInput.value : "").trim();

      if (!author || !comment) {
        if (reviewError) {
          reviewError.textContent = "Vui lòng nhập đầy đủ tên và nội dung nhận xét.";
        }
        return;
      }

      const now = new Date();
      const day = String(now.getDate()).padStart(2, "0");
      const month = String(now.getMonth() + 1).padStart(2, "0");
      const year = now.getFullYear();

      saveUserReview(book.id, {
        author,
        date: `${day}/${month}/${year}`,
        rating: selectedStars,
        comment
      });

      if (commentInput) commentInput.value = "";
      if (reviewError) reviewError.textContent = "";
      closeReviewModal();
      renderReviewsSection();
      showToast("Cảm ơn bạn đã gửi đánh giá!");
    });
  }
})();
