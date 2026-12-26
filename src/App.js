import React, { useState, useEffect, useCallback } from 'react';
import './App.css';
import { api } from './services/api';
import AuthPage from './components/AuthPage';
import Navbar from './components/Navbar';
import BookCatalog from './components/BookCatalog';
import MyLoans from './components/MyLoans';
import AdminPanel from './components/AdminPanel';
import AdminStudentRegister from './components/AdminStudentRegister';
import AlertModal from './components/AlertModal';
import Footer from './components/Footer';

const STORAGE_KEY = 'booknest_current_user';

function App() {
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [activePage, setActivePage] = useState('catalog');
  const [books, setBooks] = useState([]);
  const [loans, setLoans] = useState([]);
  const [reservations, setReservations] = useState([]);
  const [users, setUsers] = useState([]);
  const [alertInfo, setAlertInfo] = useState(null);
  const [showChangePassword, setShowChangePassword] = useState(false);
  const [pwdForm, setPwdForm] = useState({
    current_password: '',
    new_password: '',
    confirm_password: '',
  });
  const [notifiedReservationIds, setNotifiedReservationIds] = useState([]);

  useEffect(() => {
    try {
      if (currentUser) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(currentUser));
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    } catch {}
  }, [currentUser]);

  const loadAllData = useCallback(async () => {
    try {
      const [booksData, loansData, reservationsData, usersData] = await Promise.all([
        api.getBooks(),
        api.getLoans(),
        api.getReservations(),
        api.getUsers(),
      ]);
      setBooks(booksData);
      setLoans(loansData);
      setReservations(reservationsData);
      setUsers(usersData);

      setCurrentUser((prev) => {
        if (!prev) return null;
        const freshUser = usersData.find((u) => u.id === prev.id);
        return freshUser ? { ...prev, ...freshUser } : null;
      });
    } catch (err) {
      setAlertInfo({
        type: 'error',
        title: 'Bağlantı Hatası',
        message: 'Backend sunucusuna ulaşılamadı. Lütfen terminalde "node backend/server.js" komutunun çalıştığından emin olun.',
      });
    }
  }, []);

  useEffect(() => {
    if (currentUser) {
      loadAllData();
    }
  }, [currentUser, loadAllData]);

  useEffect(() => {
    if (!currentUser || reservations.length === 0) return;

    const readyRes = reservations.find(
      (r) =>
        Number(r.user_id) === Number(currentUser.id) &&
        r.status === 'ready' &&
        !notifiedReservationIds.includes(r.id)
    );

    if (readyRes) {
      setNotifiedReservationIds((prev) => [...prev, readyRes.id]);
      setAlertInfo({
        type: 'success',
        title: 'Rezervasyon Sıranız Geldi!',
        message: `Sırada beklediğiniz "${readyRes.book_title}" artık müsait! Kitap kataloğundan ödünç alabilirsiniz.`,
      });
    }
  }, [currentUser, reservations, notifiedReservationIds]);

  const handleLogout = () => {
    setCurrentUser(null);
    setActivePage('catalog');
    setNotifiedReservationIds([]);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {}
  };

  const handleChangePasswordSubmit = async (e) => {
    e.preventDefault();
    if (pwdForm.new_password !== pwdForm.confirm_password) {
      setAlertInfo({
        type: 'error',
        title: 'Şifreler Eşleşmiyor',
        message: 'Yeni şifre ile şifre tekrarı aynı olmalıdır.',
      });
      return;
    }
    try {
      const res = await api.changePassword({
        user_id: currentUser.id,
        current_password: pwdForm.current_password,
        new_password: pwdForm.new_password,
      });
      setShowChangePassword(false);
      setPwdForm({ current_password: '', new_password: '', confirm_password: '' });
      setAlertInfo({
        type: 'success',
        title: 'Şifre Güncellendi',
        message: res.message,
      });
    } catch (err) {
      setAlertInfo({
        type: 'error',
        title: 'Şifre Değiştirme Hatası',
        message: err.message,
      });
    }
  };

  const todayStr = new Date().toISOString().split('T')[0];
  const overdueCount = currentUser
    ? loans.filter(
        (l) => l.user_id === currentUser.id && l.status === 'active' && l.due_date < todayStr
      ).length
    : 0;

  return (
    <div className="app-container">
      {!currentUser ? (
        <AuthPage onLogin={(user) => setCurrentUser(user)} showAlert={setAlertInfo} />
      ) : (
        <>
          <Navbar
            currentUser={currentUser}
            activePage={activePage}
            setActivePage={setActivePage}
            onLogout={handleLogout}
            onOpenChangePassword={() => setShowChangePassword(true)}
            overdueCount={overdueCount}
          />

          <main className="main-content">
            {activePage === 'catalog' && (
              <BookCatalog
                books={books}
                loans={loans}
                reservations={reservations}
                currentUser={currentUser}
                onRefresh={loadAllData}
                showAlert={setAlertInfo}
              />
            )}

            {activePage === 'loans' && currentUser.role !== 'admin' && (
              <MyLoans
                loans={loans}
                reservations={reservations}
                currentUser={currentUser}
                onRefresh={loadAllData}
                showAlert={setAlertInfo}
              />
            )}

            {activePage === 'student-register' && currentUser.role === 'admin' && (
              <AdminStudentRegister
                users={users}
                loans={loans}
                currentUser={currentUser}
                onRefresh={loadAllData}
                showAlert={setAlertInfo}
              />
            )}

            {activePage === 'admin' && currentUser.role === 'admin' && (
              <AdminPanel
                books={books}
                loans={loans}
                reservations={reservations}
                users={users}
                currentUser={currentUser}
                onRefresh={loadAllData}
                showAlert={setAlertInfo}
              />
            )}
          </main>

          <Footer />
        </>
      )}

      {showChangePassword && (
        <div className="modal-backdrop" onClick={() => setShowChangePassword(false)}>
          <div className="modal-card modal-confirm" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <span className="modal-badge badge-info">Hesap Güvenliği</span>
              <button className="modal-close-x" onClick={() => setShowChangePassword(false)}>
                ×
              </button>
            </div>
            <h3 className="modal-title">Şifre Değiştir</h3>
            <form className="auth-form" onSubmit={handleChangePasswordSubmit}>
              <div className="form-group">
                <label>Mevcut Şifreniz</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={pwdForm.current_password}
                  onChange={(e) => setPwdForm({ ...pwdForm, current_password: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Yeni Şifre</label>
                <input
                  type="password"
                  placeholder="En az 4 karakter"
                  value={pwdForm.new_password}
                  onChange={(e) => setPwdForm({ ...pwdForm, new_password: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Yeni Şifre (Tekrar)</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={pwdForm.confirm_password}
                  onChange={(e) => setPwdForm({ ...pwdForm, confirm_password: e.target.value })}
                  required
                />
              </div>
              <div className="modal-actions">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowChangePassword(false)}
                >
                  Vazgeç
                </button>
                <button type="submit" className="btn btn-primary">
                  Şifreyi Güncelle
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <AlertModal alertData={alertInfo} onClose={() => setAlertInfo(null)} />
    </div>
  );
}

export default App;