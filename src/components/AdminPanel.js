import React, { useState } from 'react';
import { api } from '../services/api';

function AdminPanel({ books, loans, reservations, users, currentUser, onRefresh, showAlert }) {
  const [activeTab, setActiveTab] = useState('books');

  const [newBook, setNewBook] = useState({
    title: '',
    author: '',
    category: '',
    isbn: '',
    total_copies: 3,
    description: '',
  });

  const [editingBook, setEditingBook] = useState(null);

  const [newUser, setNewUser] = useState({
    full_name: '',
    email: '',
    password: '',
    role: 'user',
  });

  const handleAddBook = async (e) => {
    e.preventDefault();
    try {
      await api.addBook(newBook);
      showAlert({
        type: 'success',
        title: 'Kitap Eklendi',
        message: `"${newBook.title}" envantere başarıyla eklendi.`,
      });
      setNewBook({ title: '', author: '', category: '', isbn: '', total_copies: 3, description: '' });
      onRefresh();
    } catch (err) {
      showAlert({ type: 'error', title: 'Hata', message: err.message });
    }
  };

  const handleUpdateBook = async (e) => {
    e.preventDefault();
    try {
      await api.updateBook(editingBook.id, editingBook);
      showAlert({
        type: 'success',
        title: 'Kitap Güncellendi',
        message: `"${editingBook.title}" bilgileri kaydedildi.`,
      });
      setEditingBook(null);
      onRefresh();
    } catch (err) {
      showAlert({ type: 'error', title: 'Güncelleme Hatası', message: err.message });
    }
  };

  const handleDeleteBook = async (book) => {
    try {
      await api.deleteBook(book.id);
      showAlert({
        type: 'info',
        title: 'Kitap Silindi',
        message: `"${book.title}" katalogdan kaldırıldı.`,
      });
      onRefresh();
    } catch (err) {
      showAlert({ type: 'error', title: 'Silme Engellendi', message: err.message });
    }
  };

  const handleAdminReturn = async (loanId) => {
    try {
      const res = await api.returnBook(loanId);
      showAlert({
        type: res.late ? 'warning' : 'success',
        title: res.late ? 'Geç Teslim Onaylandı (7 Gün Ceza)' : 'İade Onaylandı',
        message: res.message,
      });
      onRefresh();
    } catch (err) {
      showAlert({ type: 'error', title: 'Hata', message: err.message });
    }
  };

  const handleSimulateOverdue = async (loanId) => {
    try {
      const res = await api.simulateOverdue(loanId);
      showAlert({
        type: 'info',
        title: 'Gecikme Simüle Edildi',
        message: `${res.message} Şimdi bu kitap iade edildiğinde üyeye 7 gün kitap alma yasağı uygulanacaktır.`,
      });
      onRefresh();
    } catch (err) {
      showAlert({ type: 'error', title: 'Hata', message: err.message });
    }
  };

  const handleCreateUser = async (e) => {
    e.preventDefault();
    try {
      const adminId = currentUser?.id || users.find((u) => u.role === 'admin')?.id;
      await api.createUserByAdmin({
        admin_id: adminId,
        full_name: newUser.full_name,
        email: newUser.email,
        password: newUser.password,
        role: newUser.role,
      });
      showAlert({
        type: 'success',
        title: 'Yeni Kişi Kaydedildi',
        message: `${newUser.full_name} (${newUser.role === 'admin' ? 'Yönetici' : 'Öğrenci'}) sisteme başarıyla eklendi.`,
      });
      setNewUser({ full_name: '', email: '', password: '', role: 'user' });
      onRefresh();
    } catch (err) {
      showAlert({ type: 'error', title: 'Kayıt Hatası', message: err.message });
    }
  };

  const activeLoans = loans.filter((l) => l.status === 'active');
  const todayStr = new Date().toISOString().split('T')[0];
  const overdueLoans = activeLoans.filter((l) => l.due_date < todayStr);

  return (
    <section className="page-section">
      <div className="section-header">
        <div>
          <h2>Kütüphane Yönetim Paneli</h2>
          <p>Envanter, ödünç/iade hareketleri, rezervasyonlar ve kullanıcı hesaplarını yönetin.</p>
        </div>
      </div>

      {/* Özet KPI Kartları */}
      <div className="kpi-row">
        <div className="kpi-card">
          <span>Toplam Eser</span>
          <strong>{books.length}</strong>
        </div>
        <div className="kpi-card">
          <span>Aktif Ödünç</span>
          <strong>{activeLoans.length}</strong>
        </div>
        <div className="kpi-card kpi-alert">
          <span>Geciken İade</span>
          <strong>{overdueLoans.length}</strong>
        </div>
        <div className="kpi-card">
          <span>Kayıtlı Kullanıcı</span>
          <strong>{users.length}</strong>
        </div>
      </div>

      {/* Admin Sekmeleri */}
      <div className="admin-tabs">
        <button
          className={activeTab === 'books' ? 'tab-pill active' : 'tab-pill'}
          onClick={() => setActiveTab('books')}
        >
          Kitap & Stok Yönetimi ({books.length})
        </button>
        <button
          className={activeTab === 'loans' ? 'tab-pill active' : 'tab-pill'}
          onClick={() => setActiveTab('loans')}
        >
          Ödünç & İade Takibi ({activeLoans.length})
        </button>
        <button
          className={activeTab === 'reservations' ? 'tab-pill active' : 'tab-pill'}
          onClick={() => setActiveTab('reservations')}
        >
          Rezervasyon Sırası ({reservations.length})
        </button>
        <button
          className={activeTab === 'users' ? 'tab-pill active' : 'tab-pill'}
          onClick={() => setActiveTab('users')}
        >
          Kullanıcı Kayıt & Listesi ({users.length})
        </button>
      </div>

      {/* SEKME 1: KİTAP YÖNETİMİ */}
      {activeTab === 'books' && (
        <>
          <form className="admin-form-card" onSubmit={handleAddBook}>
            <h3>Yeni Kitap Ekle</h3>
            <div className="form-grid">
              <input
                type="text"
                placeholder="Kitap Adı"
                value={newBook.title}
                onChange={(e) => setNewBook({ ...newBook, title: e.target.value })}
                required
              />
              <input
                type="text"
                placeholder="Yazar"
                value={newBook.author}
                onChange={(e) => setNewBook({ ...newBook, author: e.target.value })}
                required
              />
              <input
                type="text"
                placeholder="Kategori (Örn: Rus Edebiyatı)"
                value={newBook.category}
                onChange={(e) => setNewBook({ ...newBook, category: e.target.value })}
                required
              />
              <input
                type="text"
                placeholder="ISBN"
                value={newBook.isbn}
                onChange={(e) => setNewBook({ ...newBook, isbn: e.target.value })}
                required
              />
              <input
                type="number"
                min="1"
                placeholder="Toplam Kopya"
                value={newBook.total_copies}
                onChange={(e) => setNewBook({ ...newBook, total_copies: Number(e.target.value) })}
                required
              />
              <input
                type="text"
                placeholder="Kısa Açıklama (Opsiyonel)"
                value={newBook.description}
                onChange={(e) => setNewBook({ ...newBook, description: e.target.value })}
              />
              <button type="submit" className="btn btn-primary">
                Envantere Ekle
              </button>
            </div>
          </form>

          {editingBook && (
            <form className="admin-form-card edit-highlight" onSubmit={handleUpdateBook}>
              <h3>Kitap Düzenle: {editingBook.title}</h3>
              <div className="form-grid">
                <input
                  type="text"
                  value={editingBook.title}
                  onChange={(e) => setEditingBook({ ...editingBook, title: e.target.value })}
                  required
                />
                <input
                  type="text"
                  value={editingBook.author}
                  onChange={(e) => setEditingBook({ ...editingBook, author: e.target.value })}
                  required
                />
                <input
                  type="text"
                  value={editingBook.category}
                  onChange={(e) => setEditingBook({ ...editingBook, category: e.target.value })}
                  required
                />
                <input
                  type="number"
                  min="1"
                  value={editingBook.total_copies}
                  onChange={(e) =>
                    setEditingBook({ ...editingBook, total_copies: Number(e.target.value) })
                  }
                  required
                />
                <input
                  type="number"
                  min="0"
                  max={editingBook.total_copies}
                  value={editingBook.available_copies}
                  onChange={(e) =>
                    setEditingBook({ ...editingBook, available_copies: Number(e.target.value) })
                  }
                  required
                />
                <div className="edit-btns">
                  <button type="submit" className="btn btn-primary btn-sm">
                    Kaydet
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => setEditingBook(null)}
                  >
                    İptal
                  </button>
                </div>
              </div>
            </form>
          )}

          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Kitap</th>
                  <th>Yazar</th>
                  <th>Kategori</th>
                  <th>ISBN</th>
                  <th>Müsait / Toplam</th>
                  <th>İşlemler</th>
                </tr>
              </thead>
              <tbody>
                {books.map((b) => (
                  <tr key={b.id}>
                    <td><strong>{b.title}</strong></td>
                    <td>{b.author}</td>
                    <td>{b.category}</td>
                    <td>{b.isbn}</td>
                    <td>{b.available_copies} / {b.total_copies}</td>
                    <td className="action-cell">
                      <button
                        className="btn btn-secondary btn-sm"
                        onClick={() => setEditingBook(b)}
                      >
                        Düzenle
                      </button>
                      <button
                        className="btn btn-outline-red btn-sm"
                        onClick={() => handleDeleteBook(b)}
                      >
                        Sil
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {/* SEKME 2: ÖDÜNÇ & İADE TAKİBİ */}
      {activeTab === 'loans' && (
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Üye</th>
                <th>Kitap</th>
                <th>Alış Tarihi</th>
                <th>Son İade</th>
                <th>Durum</th>
                <th>İşlem</th>
              </tr>
            </thead>
            <tbody>
              {loans.map((loan) => {
                const isOverdue = loan.status === 'active' && loan.due_date < todayStr;
                return (
                  <tr key={loan.id}>
                    <td>{loan.user_name} ({loan.user_email})</td>
                    <td><strong>{loan.book_title}</strong></td>
                    <td>{loan.borrow_date}</td>
                    <td>{loan.due_date}</td>
                    <td>
                      {loan.status === 'returned' ? (
                        <span className="status-pill pill-green">İade Edildi</span>
                      ) : isOverdue ? (
                        <span className="status-pill pill-red">Gecikmiş</span>
                      ) : (
                        <span className="status-pill pill-orange">Ödünçte</span>
                      )}
                    </td>
                    <td className="action-cell">
                      {loan.status === 'active' && (
                        <>
                          <button
                            className="btn btn-primary btn-sm"
                            onClick={() => handleAdminReturn(loan.id)}
                          >
                            Teslim Al (İade)
                          </button>
                          {!isOverdue && (
                            <button
                              className="btn btn-nude btn-sm"
                              onClick={() => handleSimulateOverdue(loan.id)}
                            >
                              Gecikme Simüle Et
                            </button>
                          )}
                        </>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* SEKME 3: REZERVASYONLAR */}
      {activeTab === 'reservations' && (
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Üye</th>
                <th>Kitap</th>
                <th>Talep Tarihi</th>
                <th>Durum</th>
              </tr>
            </thead>
            <tbody>
              {reservations.length === 0 ? (
                <tr>
                  <td colSpan="4">Aktif rezervasyon talebi bulunmuyor.</td>
                </tr>
              ) : (
                reservations.map((r) => (
                  <tr key={r.id}>
                    <td>{r.user_name}</td>
                    <td><strong>{r.book_title}</strong></td>
                    <td>{r.created_at}</td>
                    <td><span className="status-pill pill-orange">Sırada Bekliyor</span></td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* SEKME 4: YENİ KİŞİ KAYIT ETME & KULLANICI LİSTESİ */}
      {activeTab === 'users' && (
        <>
          <form className="admin-form-card" onSubmit={handleCreateUser}>
            <h3>Yeni Kişi Kayıt Et (Öğrenci veya Yönetici)</h3>
            <div className="form-grid">
              <input
                type="text"
                placeholder="Ad Soyad"
                value={newUser.full_name}
                onChange={(e) => setNewUser({ ...newUser, full_name: e.target.value })}
                required
              />
              <input
                type="email"
                placeholder="E-Posta Adresi"
                value={newUser.email}
                onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                required
              />
              <input
                type="password"
                placeholder="Geçici Şifre"
                value={newUser.password}
                onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
                required
              />
              <select
                value={newUser.role}
                onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
                style={{
                  padding: '9px 12px',
                  border: '1px solid #cfc1ae',
                  borderRadius: '8px',
                  backgroundColor: '#ffffff',
                  fontFamily: 'inherit',
                }}
              >
                <option value="user">Öğrenci / Üye</option>
                <option value="admin">Admin (Yönetici)</option>
              </select>
              <button type="submit" className="btn btn-primary">
                Kişiyi Kaydet
              </button>
            </div>
          </form>

          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Ad Soyad</th>
                  <th>E-Posta</th>
                  <th>Yetki Rolü</th>
                  <th>Ödünç Alma Durumu</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => {
                  const userSuspended = u.suspended_until && todayStr < u.suspended_until;
                  return (
                    <tr key={u.id}>
                      <td>#{u.id}</td>
                      <td><strong>{u.full_name}</strong></td>
                      <td>{u.email}</td>
                      <td>
                        <span className={u.role === 'admin' ? 'status-pill pill-red' : 'status-pill pill-green'}>
                          {u.role === 'admin' ? 'Admin (Yönetici)' : 'Öğrenci / Üye'}
                        </span>
                      </td>
                      <td>
                        {userSuspended ? (
                          <span className="status-pill pill-red">
                            Kısıtlı ({u.suspended_until} tarihine kadar)
                          </span>
                        ) : (
                          <span className="status-pill pill-green">Kitap Alabilir</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </>
      )}
    </section>
  );
}

export default AdminPanel;