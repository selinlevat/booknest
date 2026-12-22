import React, { useState } from 'react';
import { api } from '../services/api';

function AdminStudentRegister({ users, loans, currentUser, onRefresh, showAlert }) {
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    password: '',
    role: 'user',
  });
  const [searchTerm, setSearchTerm] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const adminId = currentUser?.id || users.find((u) => u.role === 'admin')?.id;
      await api.createUserByAdmin({
        admin_id: adminId,
        full_name: formData.full_name,
        email: formData.email,
        password: formData.password,
        role: formData.role,
      });

      showAlert({
        type: 'success',
        title: 'Öğrenci Kaydı Oluşturuldu',
        message: `${formData.full_name} (${
          formData.role === 'admin' ? 'Yönetici' : 'Öğrenci'
        }) sisteme başarıyla kaydedildi.`,
      });

      setFormData({
        full_name: '',
        email: '',
        password: '',
        role: 'user',
      });
      onRefresh();
    } catch (err) {
      showAlert({
        type: 'error',
        title: 'Kayıt Başarısız',
        message: err.message,
      });
    }
  };

  const todayStr = new Date().toISOString().split('T')[0];

  const filteredUsers = users.filter(
    (u) =>
      u.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const studentCount = users.filter((u) => u.role === 'user').length;
  const adminCount = users.filter((u) => u.role === 'admin').length;

  return (
    <section className="page-section">
      <div className="section-header">
        <div>
          <h2>Öğrenci & Üye Kayıt Merkezi</h2>
          <p>Yeni öğrenci hesaplarını sisteme tanımlayın ve kayıtlı üyelerin kütüphane durumunu görüntüleyin.</p>
        </div>
      </div>

      {/* Özet Bilgi Kartları */}
      <div className="kpi-row" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
        <div className="kpi-card">
          <span>Toplam Kayıtlı Kişi</span>
          <strong>{users.length}</strong>
        </div>
        <div className="kpi-card">
          <span>Kayıtlı Öğrenci</span>
          <strong>{studentCount}</strong>
        </div>
        <div className="kpi-card">
          <span>Yönetici (Admin)</span>
          <strong>{adminCount}</strong>
        </div>
      </div>

      {/* Yeni Öğrenci Kayıt Formu */}
      <form className="admin-form-card" onSubmit={handleSubmit}>
        <h3>Yeni Öğrenci Kaydı Oluştur</h3>
        <div className="form-grid">
          <input
            type="text"
            placeholder="Öğrenci Adı Soyadı (Örn: Mert Demir)"
            value={formData.full_name}
            onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
            required
          />
          <input
            type="email"
            placeholder="Öğrenci E-Posta Adresi"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
          />
          <input
            type="password"
            placeholder="Giriş Şifresi Belirleyin"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            required
          />
          <select
            value={formData.role}
            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
            style={{
              padding: '9px 12px',
              border: '1px solid #cfc1ae',
              borderRadius: '8px',
              backgroundColor: '#ffffff',
              fontFamily: 'inherit',
            }}
          >
            <option value="user">Öğrenci / Üye</option>
            <option value="admin">Yönetici (Admin)</option>
          </select>
          <button type="submit" className="btn btn-primary">
            Öğrenciyi Kaydet
          </button>
        </div>
      </form>

      {/* Kayıtlı Öğrenciler Listesi */}
      <div className="section-header" style={{ marginTop: '28px', marginBottom: '14px' }}>
        <h3 className="sub-heading" style={{ margin: 0 }}>
          Kayıtlı Öğrenciler ve Üyeler ({filteredUsers.length})
        </h3>
        <input
          type="text"
          placeholder="İsim veya e-posta ile ara..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            padding: '8px 14px',
            border: '1px solid #cfc1ae',
            borderRadius: '8px',
            minWidth: '250px',
            backgroundColor: '#fff',
          }}
        />
      </div>

      <div className="table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              <th>Öğrenci No</th>
              <th>Ad Soyad</th>
              <th>E-Posta</th>
              <th>Hesap Türü</th>
              <th>Üzerindeki Kitap</th>
              <th>Ödünç Alma Durumu</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map((u) => {
              const userActiveLoans = loans.filter(
                (l) => l.user_id === u.id && l.status === 'active'
              ).length;
              const isSuspended = u.suspended_until && todayStr < u.suspended_until;

              return (
                <tr key={u.id}>
                  <td>#{u.id}</td>
                  <td>
                    <strong>{u.full_name}</strong>
                  </td>
                  <td>{u.email}</td>
                  <td>
                    <span
                      className={
                        u.role === 'admin' ? 'status-pill pill-red' : 'status-pill pill-green'
                      }
                    >
                      {u.role === 'admin' ? 'Yönetici (Admin)' : 'Öğrenci'}
                    </span>
                  </td>
                  <td>{userActiveLoans} aktif kitap</td>
                  <td>
                    {isSuspended ? (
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
    </section>
  );
}

export default AdminStudentRegister;