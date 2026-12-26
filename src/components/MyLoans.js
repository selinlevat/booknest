import React from 'react';
import { api } from '../services/api';

function MyLoans({ loans, reservations, currentUser, onRefresh, showAlert }) {
  const myLoans = loans.filter((l) => l.user_id === currentUser.id);
  const activeLoans = myLoans.filter((l) => l.status === 'active');
  const pastLoans = myLoans.filter((l) => l.status === 'returned');
  const myReservations = reservations.filter((r) => r.user_id === currentUser.id);

  const today = new Date();
  const todayStr = today.toISOString().split('T')[0];

  const getDaysDiff = (dueDateStr) => {
    const due = new Date(dueDateStr);
    const diffTime = due - today;
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  const upcomingOrOverdue = activeLoans.filter((loan) => getDaysDiff(loan.due_date) <= 3);
  const isSuspended = currentUser.suspended_until && todayStr < currentUser.suspended_until;

  const handleReturn = async (loan) => {
    try {
      const res = await api.returnBook(loan.id);
      showAlert({
        type: res.late ? 'warning' : 'success',
        title: res.late ? 'Geç Teslim — 7 Gün Kısıtlama Uygulandı' : 'Kitap İade Edildi',
        message: res.message,
      });
      onRefresh();
    } catch (err) {
      showAlert({
        type: 'error',
        title: 'İade Hatası',
        message: err.message,
      });
    }
  };

  return (
    <section className="page-section">
      <div className="section-header">
        <div>
          <h2>Ödünç Aldığım Kitaplar & Rezervasyonlarım</h2>
          <p>İade tarihlerinizi takip edebilir, okuduğunuz kitapları tek tıkla teslim edebilirsiniz.</p>
        </div>
      </div>

      {isSuspended && (
        <div className="notification-banner">
          <h4>Geç Teslim Kısıtlaması Aktif (7 Gün Ceza Süresi)</h4>
          <p>
            Önceki bir kitabı son iade tarihinden sonra teslim ettiğiniz için hesabınıza 7 günlük ödünç alma
            kısıtlaması uygulanmıştır. <strong>{currentUser.suspended_until}</strong> tarihinden itibaren
            tekrar kitap ödünç alabilirsiniz.
          </p>
        </div>
      )}

      {upcomingOrOverdue.length > 0 && (
        <div className="notification-banner">
          <h4>Teslim Tarihi Hatırlatması (Geç Teslimde 7 Gün Kısıtlama Uygulanır)</h4>
          <ul>
            {upcomingOrOverdue.map((loan) => {
              const days = getDaysDiff(loan.due_date);
              return (
                <li key={loan.id}>
                  <strong>{loan.book_title}</strong>:{' '}
                  {days < 0
                    ? `İade tarihi ${Math.abs(days)} gün gecikmiş! (${loan.due_date}) — Teslim ettiğinizde 7 gün yeni kitap alamazsınız.`
                    : days === 0
                    ? 'Bugün son teslim günü!'
                    : `Teslim tarihine ${days} gün kaldı (${loan.due_date}).`}
                </li>
              );
            })}
          </ul>
        </div>
      )}

      <h3 className="sub-heading">Şu An Okuduğum Kitaplar ({activeLoans.length})</h3>
      {activeLoans.length === 0 ? (
        <div className="empty-state">Şu an üzerinizde ödünç alınmış aktif bir kitap bulunmuyor.</div>
      ) : (
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Kitap Adı</th>
                <th>Yazar</th>
                <th>Alış Tarihi</th>
                <th>Son İade Tarihi</th>
                <th>Durum</th>
                <th>İşlem</th>
              </tr>
            </thead>
            <tbody>
              {activeLoans.map((loan) => {
                const days = getDaysDiff(loan.due_date);
                return (
                  <tr key={loan.id}>
                    <td><strong>{loan.book_title}</strong></td>
                    <td>{loan.book_author}</td>
                    <td>{loan.borrow_date}</td>
                    <td>{loan.due_date}</td>
                    <td>
                      {days < 0 ? (
                        <span className="status-pill pill-red">Gecikmiş ({Math.abs(days)} gün)</span>
                      ) : days <= 3 ? (
                        <span className="status-pill pill-orange">Son {days} gün</span>
                      ) : (
                        <span className="status-pill pill-green">Süresi Var</span>
                      )}
                    </td>
                    <td>
                      <button className="btn btn-primary btn-sm" onClick={() => handleReturn(loan)}>
                        İade Et
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      <h3 className="sub-heading">Rezervasyon Taleplerim ({myReservations.length})</h3>
      {myReservations.length === 0 ? (
        <p className="muted-text">Aktif bir rezervasyon sıranız bulunmuyor.</p>
      ) : (
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Kitap Adı</th>
                <th>Talep Tarihi</th>
                <th>Durum</th>
              </tr>
            </thead>
            <tbody>
              {myReservations.map((res) => (
                <tr key={res.id}>
                  <td><strong>{res.book_title}</strong></td>
                  <td>{res.created_at}</td>
                  <td>
                    {res.status === 'ready' ? (
                      <span className="status-pill pill-green">Ödünç Almaya Hazır!</span>
                    ) : res.status === 'fulfilled' ? (
                      <span className="status-pill pill-green">Tamamlandı</span>
                    ) : (
                      <span className="status-pill pill-orange">Sırada Bekliyor</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <h3 className="sub-heading">Geçmiş Okuma Kayıtlarım ({pastLoans.length})</h3>
      {pastLoans.length === 0 ? (
        <p className="muted-text">Henüz iade edilmiş kitap geçmişiniz yok.</p>
      ) : (
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Kitap Adı</th>
                <th>Yazar</th>
                <th>Alış Tarihi</th>
                <th>İade Edilen Tarih</th>
                <th>Durum</th>
              </tr>
            </thead>
            <tbody>
              {pastLoans.map((loan) => {
                const returnedLate = loan.return_date && loan.return_date > loan.due_date;
                return (
                  <tr key={loan.id}>
                    <td>{loan.book_title}</td>
                    <td>{loan.book_author}</td>
                    <td>{loan.borrow_date}</td>
                    <td>{loan.return_date}</td>
                    <td>
                      {returnedLate ? (
                        <span className="status-pill pill-red">Geç İade Edildi (7 Gün Ceza)</span>
                      ) : (
                        <span className="status-pill pill-green">Zamanında İade</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default MyLoans;