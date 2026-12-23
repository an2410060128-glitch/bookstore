"use client";

import { useEffect, useMemo, useState } from "react";
import seedBooks from "../data/books.json";

const money = (value) => new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(value);
const blank = { title: "", author: "", category: "Văn học", price: "", stock: "" };

export default function Home() {
  const [books, setBooks] = useState(seedBooks);
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState("title");
  const [sortDir, setSortDir] = useState("asc");
  const [notice, setNotice] = useState("");
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState(blank);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try { const saved = localStorage.getItem("moc-books"); if (saved) setBooks(JSON.parse(saved)); } catch { /* Use the bundled sample when storage is unavailable. */ }
    setReady(true);
  }, []);
  useEffect(() => { if (ready) localStorage.setItem("moc-books", JSON.stringify(books)); }, [books, ready]);
  const filtered = useMemo(() => books.filter((b) => `${b.title} ${b.author} ${b.category}`.toLowerCase().includes(query.toLowerCase())), [books, query]);
  const openAdd = () => { setForm(blank); setModal({ type: "add" }); };
  const openEdit = (book) => { setForm({ ...book, price: String(book.price), stock: String(book.stock) }); setModal({ type: "edit", id: book.id }); };
  const save = (event) => {
    event.preventDefault();
    const item = { ...form, id: modal.type === "edit" ? modal.id : Date.now(), price: Number(form.price), stock: Number(form.stock) };
    setBooks((list) => modal.type === "edit" ? list.map((b) => b.id === item.id ? item : b) : [item, ...list]); setModal(null);
  };
  const remove = (book) => { if (window.confirm(`Xóa sách “${book.title}”?`)) setBooks((list) => list.filter((b) => b.id !== book.id)); };
  const remaining = books.filter((b) => b.stock > 0).length;
  return <main className="shell">
    <aside className="sidebar"><a className="brand" href="#"><span className="brand-icon">B</span> Nhà Sách <b>Mộc</b></a><p className="nav-label">MENU CHÍNH</p><a className="nav-item" href="#">◫　Tổng quan</a><a className="nav-item active" href="#books">▤　Quản lý sách</a><a className="nav-item" href="#">♙　Khách hàng</a><a className="nav-item" href="#">▣　Đơn hàng</a><div className="sidebar-bottom"><div className="avatar">KT</div><div><strong>Kiệt Trần</strong><small>Quản trị viên</small></div><span className="dots">•••</span></div></aside>
    <section className="content"><header className="topbar"><div className="crumb">Cửa hàng <span>/</span> <strong>Quản lý sách</strong></div><div className="top-actions"><button className="icon-button" aria-label="Thông báo">♧</button><div className="avatar small">KT</div></div></header><div className="page">
      <div className="heading"><div><p className="eyebrow">KHO SÁCH</p><h1>Quản lý sách</h1><p className="subtitle">Theo dõi và cập nhật danh mục sách của cửa hàng.</p></div><button className="primary" onClick={openAdd}>＋　Thêm sách mới</button></div>
      <div className="stats"><article className="stat"><div className="stat-top"><span>Tổng đầu sách</span><i>▤</i></div><strong>{books.length}</strong><small>Đầu sách trong danh mục</small></article><article className="stat"><div className="stat-top"><span>Còn hàng</span><i className="green">↗</i></div><strong>{remaining}</strong><small>Đang có thể bán</small></article><article className="stat"><div className="stat-top"><span>Sắp hết hàng</span><i className="amber">!</i></div><strong>{books.filter((b) => b.stock > 0 && b.stock < 10).length}</strong><small>Cần kiểm tra tồn kho</small></article></div>
      <section className="table-card" id="books"><div className="table-heading"><div><h2>Danh sách sách</h2><p>Danh mục các sản phẩm hiện có trong cửa hàng</p></div><span className="result-count">{filtered.length} kết quả</span></div><div className="search-row"><label className="search">⌕ <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Tìm theo tên sách, tác giả..." /></label></div><div className="table-wrap"><table><thead><tr><th>TÊN SÁCH</th><th>TÁC GIẢ</th><th>THỂ LOẠI</th><th>GIÁ BÁN</th><th>TỒN KHO</th><th>THAO TÁC</th></tr></thead><tbody>{filtered.map((book, i) => <tr key={book.id}><td><div className="book"><div className={`cover cover-${(i % 5) + 1}`}>✳</div><strong>{book.title}</strong></div></td><td>{book.author}</td><td><span className="tag">{book.category}</span></td><td className="price">{money(book.price)}</td><td><span className={`stock ${book.stock === 0 ? "out" : book.stock < 10 ? "low" : ""}`}><i />{book.stock === 0 ? "Hết hàng" : `${book.stock} cuốn`}</span></td><td><button className="row-action" onClick={() => openEdit(book)}>Sửa</button><button className="row-action danger" onClick={() => remove(book)}>Xóa</button></td></tr>)}</tbody></table>{filtered.length === 0 && <p className="empty">Không tìm thấy sách phù hợp.</p>}</div><div className="pagination"><span>Đang hiển thị <b>{filtered.length}</b> trong <b>{books.length}</b> đầu sách</span><button onClick={() => { if (window.confirm("Khôi phục danh sách sách mẫu? Thay đổi hiện tại sẽ bị xóa.")) setBooks(seedBooks); }}>Khôi phục dữ liệu mẫu</button></div></section><footer>© 2025 Nhà Sách Mộc <span>Dữ liệu demo được lưu trên trình duyệt</span></footer>
    </div></section>
    {modal && <div className="modal-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) setModal(null); }}><form className="modal" onSubmit={save}><div className="modal-title"><div><p className="eyebrow">DANH MỤC SÁCH</p><h2>{modal.type === "add" ? "Thêm sách mới" : "Chỉnh sửa thông tin sách"}</h2></div><button type="button" className="close" onClick={() => setModal(null)}>×</button></div><label>Tên sách<input required maxLength="120" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></label><label>Tác giả<input required maxLength="100" value={form.author} onChange={(e) => setForm({ ...form, author: e.target.value })} /></label><label>Thể loại<select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>{["Văn học", "Kỹ năng sống", "Thiếu nhi", "Lịch sử", "Tâm lý", "Kinh tế", "Khác"].map((x) => <option key={x}>{x}</option>)}</select></label><div className="form-row"><label>Giá bán (VNĐ)<input required type="number" min="0" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} /></label><label>Tồn kho<input required type="number" min="0" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} /></label></div><div className="modal-actions"><button type="button" className="cancel" onClick={() => setModal(null)}>Hủy</button><button className="primary">{modal.type === "add" ? "Thêm sách" : "Lưu thay đổi"}</button></div></form></div>}
  </main>;
}
