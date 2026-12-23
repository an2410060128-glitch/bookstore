// Demo cho bài tập: lưu tài khoản trong localStorage (không dùng cho web thật)
(function () {
const DEMO = { name: "Demo", email: "demo@example.com", password: "Demo@1234" };
const $ = (id) => document.getElementById(id);
const getUsers = () => [DEMO, ...JSON.parse(localStorage.getItem("users") || "[]")];
const getEmail = () => $("email").value.trim().toLowerCase();

function setError(id, text) {
  $(id + "-error").textContent = text;
  $(id).classList.toggle("invalid", Boolean(text));
  return !text;
}

function checkEmail() {
  const email = getEmail();
  if (!email) return setError("email", "Vui lòng nhập email");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setError("email", "Email không đúng định dạng");
  return setError("email", "");
}

function checkPassword() {
  const value = $("password").value;
  if (!value) return setError("password", "Vui lòng nhập mật khẩu");
  if (value.length < 8 || !/[A-Za-z]/.test(value) || !/\d/.test(value))
    return setError("password", "Mật khẩu tối thiểu 8 ký tự, có chữ và số");
  return setError("password", "");
}

if ($("login-form")) {
  if (location.hash === "#registered") {
    $("message").textContent = "Đăng ký thành công, mời bạn đăng nhập";
    $("message").className = "success";
  }
  $("login-form").addEventListener("submit", (e) => {
    e.preventDefault();
    $("message").textContent = "";
    $("message").className = "";
    const okEmail = checkEmail();
    const okPassword = setError("password", $("password").value ? "" : "Vui lòng nhập mật khẩu");
    if (!okEmail || !okPassword) return;
    const user = getUsers().find((u) => u.email === getEmail() && u.password === $("password").value);
    if (!user) {
      $("message").textContent = "Email hoặc mật khẩu không đúng";
      return;
    }
    localStorage.setItem("currentUser", user.name);
    location.href = "index.html";
  });
}

if ($("register-form")) {
  $("register-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("name").value.trim();
    const results = [
      setError("name", name ? "" : "Vui lòng nhập họ tên"),
      checkEmail(),
      checkPassword(),
      setError("confirm", !$("confirm").value ? "Vui lòng xác nhận mật khẩu"
        : $("confirm").value !== $("password").value ? "Mật khẩu xác nhận không khớp" : ""),
    ];
    if (results.includes(false)) return;
    if (getUsers().some((u) => u.email === getEmail())) return setError("email", "Email đã được đăng ký");
    const saved = getUsers().slice(1);
    saved.push({ name, email: getEmail(), password: $("password").value });
    localStorage.setItem("users", JSON.stringify(saved));
    location.href = "login.html#registered";
  });
}

// Trang chủ và Danh sách sách: hiện nút Đăng nhập hoặc tên người dùng trên header
const header = document.querySelector("[data-page] .header-inner");
if (header) {
  const name = localStorage.getItem("currentUser");
  const box = document.createElement("div");
  box.className = "user-box";
  if (name) {
    const hello = document.createElement("span");
    hello.textContent = "Xin chào, " + name;
    const logout = document.createElement("button");
    logout.className = "btn-detail";
    logout.textContent = "Đăng xuất";
    logout.addEventListener("click", () => {
      localStorage.removeItem("currentUser");
      location.href = "login.html";
    });
    box.append(hello, logout);
  } else {
    box.innerHTML = '<a class="btn-detail" href="login.html">Đăng nhập</a>';
  }
  header.append(box);
}
})();
