import React from 'react';

function Navbar({ currentUser, activePage, setActivePage, onLogout, onOpenChangePassword, overdueCount }) {
  const isAdmin = currentUser.role === 'admin';

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <div className="navbar-left" onClick={() => setActivePage('catalog')}>
          <span className="brand-badge">BookNest</span>
          <span className="brand-sub">Kütüphane Yönetim Sistemi</span>
        </div>

        <nav className="navbar-links">
          <button
            className={activePage === 'catalog' ? 'nav-btn active' : 'nav-btn'}
            onClick={() => setActivePage('catalog')}
          >
            Kitap Kataloğu
          </button>

          {!isAdmin ? (
            <button
              className={activePage === 'loans' ? 'nav-btn active' : 'nav-btn'}
              onClick={() => setActivePage('loans')}
            >
              Ödünç Aldıklarım
              {overdueCount > 0 && <span className="nav-pill">{overdueCount}</span>}
            </button>
          ) : (
            <button
              className={activePage === 'student-register' ? 'nav-btn active' : 'nav-btn'}
              onClick={() => setActivePage('student-register')}
            >
              Öğrenci Kayıt
            </button>
          )}

          {isAdmin && (
            <button
              className={activePage === 'admin' ? 'nav-btn active' : 'nav-btn'}
              onClick={() => setActivePage('admin')}
            >
              Yönetim Paneli (Admin)
            </button>
          )}
        </nav>

        <div className="navbar-right">
          <div className="user-chip">
            <span className="user-name">{currentUser.full_name}</span>
            <span className={`role-tag ${isAdmin ? 'role-admin' : 'role-user'}`}>
              {isAdmin ? 'Admin' : 'Öğrenci'}
            </span>
          </div>
          <button className="btn btn-nude btn-sm" onClick={onOpenChangePassword}>
            Şifre Değiştir
          </button>
          <button className="btn btn-logout btn-sm" onClick={onLogout}>
            Çıkış Yap
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;