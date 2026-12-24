(function () {
  const form = document.getElementById("checkoutForm");
  const fullNameInput = document.getElementById("fullName");
  const phoneInput = document.getElementById("phone");
  const addressInput = document.getElementById("address");
  const noteInput = document.getElementById("note");

  const fullNameError = document.getElementById("fullNameError");
  const phoneError = document.getElementById("phoneError");
  const addressError = document.getElementById("addressError");

  const paymentRadios = document.querySelectorAll('input[name="paymentMethod"]');
  const qrDetail = document.getElementById("qrDetail");
  const walletDetail = document.getElementById("walletDetail");
  const walletPills = document.querySelectorAll(".wallet-pill");

  let selectedWallet = "MoMo";

  const paymentLabels = {
    cod: "Thanh toán khi nhận hàng (COD)",
    qr: "Chuyển khoản ngân hàng qua mã QR",
    wallet: () => `Ví điện tử (${selectedWallet})`,
  };

  function updatePaymentUI() {
    const selected = document.querySelector('input[name="paymentMethod"]:checked');
    const selectedValue = selected ? selected.value : "cod";

    document.querySelectorAll(".payment-option").forEach((option) => {
      const radio = option.querySelector('input[type="radio"]');
      option.classList.toggle("is-selected", radio && radio.checked);
    });

    const qrWrapper = document.querySelector('[data-wrapper="qr"]');
    const walletWrapper = document.querySelector('[data-wrapper="wallet"]');

    const showQR = selectedValue === "qr";
    const showWallet = selectedValue === "wallet";

    qrDetail.hidden = !showQR;
    walletDetail.hidden = !showWallet;

    if (qrWrapper) qrWrapper.classList.toggle("is-open", showQR);
    if (walletWrapper) walletWrapper.classList.toggle("is-open", showWallet);
  }

  paymentRadios.forEach((radio) => {
    radio.addEventListener("change", updatePaymentUI);
  });

  walletPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      selectedWallet = pill.dataset.wallet || "MoMo";
      walletPills.forEach((p) => p.classList.toggle("is-active", p === pill));
    });
  });

  function setError(input, errorEl, message) {
    if (message) {
      input.classList.add("is-invalid");
      errorEl.textContent = message;
      return false;
    }
    input.classList.remove("is-invalid");
    errorEl.textContent = "";
    return true;
  }

  function validateFullName() {
    const val = fullNameInput.value.trim();
    if (!val) {
      return setError(fullNameInput, fullNameError, "Vui lòng nhập họ và tên người nhận.");
    }
    if (val.length < 2) {
      return setError(fullNameInput, fullNameError, "Họ và tên cần có ít nhất 2 ký tự.");
    }
    return setError(fullNameInput, fullNameError, "");
  }

  function validatePhone() {
    const raw = phoneInput.value.replace(/\s+/g, "");
    if (!raw) {
      return setError(phoneInput, phoneError, "Vui lòng nhập số điện thoại liên hệ.");
    }
    const vnPhoneRegex = /^(0|\+84)(3|5|7|8|9)[0-9]{8}$/;
    if (!vnPhoneRegex.test(raw)) {
      return setError(
        phoneInput,
        phoneError,
        "Số điện thoại không hợp lệ (ví dụ: 0912345678)."
      );
    }
    return setError(phoneInput, phoneError, "");
  }

  function validateAddress() {
    const val = addressInput.value.trim();
    if (!val) {
      return setError(addressInput, addressError, "Vui lòng nhập địa chỉ giao hàng chi tiết.");
    }
    if (val.length < 10) {
      return setError(
        addressInput,
        addressError,
        "Vui lòng nhập đầy đủ số nhà, tên đường, phường/xã và tỉnh/thành phố."
      );
    }
    return setError(addressInput, addressError, "");
  }

  fullNameInput.addEventListener("blur", validateFullName);
  phoneInput.addEventListener("blur", validatePhone);
  addressInput.addEventListener("blur", validateAddress);

  fullNameInput.addEventListener("input", () => {
    if (fullNameInput.classList.contains("is-invalid")) validateFullName();
  });
  phoneInput.addEventListener("input", () => {
    if (phoneInput.classList.contains("is-invalid")) validatePhone();
  });
  addressInput.addEventListener("input", () => {
    if (addressInput.classList.contains("is-invalid")) validateAddress();
  });

  function generateOrderCode() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    const rand = String(Math.floor(1000 + Math.random() * 9000));
    return `BS-${y}${m}${d}-${rand}`;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const validName = validateFullName();
    const validPhone = validatePhone();
    const validAddress = validateAddress();

    if (!validName || !validPhone || !validAddress) {
      const firstInvalid = form.querySelector(".is-invalid");
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const selected = document.querySelector('input[name="paymentMethod"]:checked');
    const methodKey = selected ? selected.value : "cod";
    const methodLabel =
      typeof paymentLabels[methodKey] === "function"
        ? paymentLabels[methodKey]()
        : paymentLabels[methodKey];

    const orderData = {
      orderCode: generateOrderCode(),
      fullName: fullNameInput.value.trim(),
      phone: phoneInput.value.trim(),
      address: addressInput.value.trim(),
      note: noteInput.value.trim(),
      paymentMethod: methodLabel,
      product: {
        title: "Nhà Giả Kim",
        author: "Paulo Coelho",
        qty: 1,
        price: "79.000đ",
        image: "assets/nha-gia-kim.jpg",
      },
      subtotal: "79.000đ",
      shipping: "15.000đ",
      total: "94.000đ",
      createdAt: new Date().toLocaleString("vi-VN"),
    };

    try {
      sessionStorage.setItem("lastOrder", JSON.stringify(orderData));
    } catch (e) {
      // Bỏ qua nếu trình duyệt chặn sessionStorage
    }

    window.location.href = "success.html";
  });

  updatePaymentUI();
})();
