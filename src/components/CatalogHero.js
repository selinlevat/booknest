import React from 'react';

export default function CatalogHero({
  user,
  books = [],
  loans = [],
  reservations = [],
}) {
  const totalBooks = books.length;
  const availableCopies = books.reduce(
    (sum, b) => sum + Number(b.available_copies || 0),
    0
  );
  const totalCategories = new Set(
    books.map((b) => b.category).filter(Boolean)
  ).size;

  const totalRealBorrows = loans.length;

  const myLoans = user
    ? loans.filter((l) => Number(l.user_id) === Number(user.id))
    : [];
  const myActiveLoans = myLoans.filter((l) => l.status === 'active');

  const readyReservations = user
    ? reservations.filter(
        (r) => Number(r.user_id) === Number(user.id) && r.status === 'ready'
      )
    : [];

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const todayStr = today.toISOString().split('T')[0];

  const isSuspended =
    user && user.suspended_until && todayStr < user.suspended_until;

  let statusNote = 'Tüm ödünç işlemleriniz güncel. Yeni bir eser keşfedebilirsiniz.';
  let statusTone = 'ok';

  if (isSuspended) {
    statusNote = `Gecikme kısıtlaması: ${user.suspended_until} tarihine kadar yeni kitap alamazsınız.`;
    statusTone = 'warn';
  } else if (readyReservations.length > 0) {
    statusNote = `Sıranız geldi! "${readyReservations[0].book_title}" ödünç almaya hazır.`;
    statusTone = 'ready';
  } else if (myActiveLoans.length > 0) {
    const overdueCount = myActiveLoans.filter(
      (l) => new Date(l.due_date) < today
    ).length;

    if (overdueCount > 0) {
      statusNote = `Dikkat: Teslim tarihi geçmiş ${overdueCount} kitabınız bulunuyor.`;
      statusTone = 'warn';
    } else {
      const sortedByDue = [...myActiveLoans].sort(
        (a, b) => new Date(a.due_date) - new Date(b.due_date)
      );
      const nearestDue = new Date(sortedByDue[0].due_date);
      const diffDays = Math.ceil((nearestDue - today) / (1000 * 60 * 60 * 24));
      statusNote =
        diffDays <= 3
          ? `Yaklaşan iade: "${sortedByDue[0].book_title}" için ${diffDays} gün kaldı.`
          : `Şu an üzerinizde ${myActiveLoans.length} aktif kitap var.`;
      statusTone = diffDays <= 3 ? 'soon' : 'ok';
    }
  }

  return (
    <section
      style={{
        background: 'linear-gradient(135deg, #1b4332 0%, #2d6a4f 100%)',
        color: '#f8fafc',
        borderRadius: '18px',
        padding: '26px 28px',
        marginBottom: '18px',
        boxShadow: '0 10px 28px rgba(27, 67, 50, 0.16)',
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '20px',
      }}
    >
      <div style={{ maxWidth: '560px', flex: '1 1 320px' }}>
        <div
          style={{
            display: 'inline-block',
            background: 'rgba(255,255,255,0.16)',
            padding: '4px 12px',
            borderRadius: '999px',
            fontSize: '11px',
            letterSpacing: '0.08em',
            fontWeight: 700,
            marginBottom: '10px',
          }}
        >
          BOOKNEST OKUMA SALONU & ARŞİVİ
        </div>

        <h1
          style={{
            margin: '0 0 8px 0',
            fontSize: '28px',
            fontFamily: 'Georgia, serif',
            fontWeight: 700,
          }}
        >
          Hoş Geldiniz, {user ? user.full_name : 'Okur'}
        </h1>

        <p
          style={{
            margin: '0 0 12px 0',
            fontSize: '14px',
            lineHeight: 1.55,
            color: 'rgba(248,250,252,0.88)',
          }}
        >
          {totalCategories} farklı kategorideki {totalBooks} eseri inceleyin; favorilerinize
          ekleyin, yorumları okuyun ve ödünç almadan önce ilk sayfalarına göz atın.
        </p>

        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '12.5px',
            padding: '6px 12px',
            borderRadius: '10px',
            background:
              statusTone === 'warn'
                ? 'rgba(239,68,68,0.28)'
                : statusTone === 'ready'
                ? 'rgba(34,197,94,0.28)'
                : statusTone === 'soon'
                ? 'rgba(245,158,11,0.24)'
                : 'rgba(255,255,255,0.14)',
            border: '1px solid rgba(255,255,255,0.22)',
          }}
        >
          <span>
            {statusTone === 'warn'
              ? '⚠️'
              : statusTone === 'ready'
              ? '🔔'
              : statusTone === 'soon'
              ? '⏳'
              : '✓'}
          </span>
          <span>{statusNote}</span>
        </div>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, minmax(84px, 1fr))',
          gap: '10px',
          flex: '0 1 420px',
          width: '100%',
        }}
      >
        <StatCard value={totalBooks} label="Toplam Eser" />
        <StatCard value={availableCopies} label="Müsait Kopya" />
        <StatCard value={totalRealBorrows} label="Gerçek Ödünç" />
        <StatCard value={myLoans.length} label="Senin Okuduğun" />
      </div>
    </section>
  );
}

function StatCard({ value, label }) {
  return (
    <div
      style={{
        background: 'rgba(255,255,255,0.12)',
        border: '1px solid rgba(255,255,255,0.16)',
        borderRadius: '14px',
        padding: '14px 10px',
        textAlign: 'center',
        backdropFilter: 'blur(4px)',
      }}
    >
      <div style={{ fontSize: '22px', fontWeight: 700, marginBottom: '4px' }}>
        {value}
      </div>
      <div style={{ fontSize: '11px', color: 'rgba(248,250,252,0.84)' }}>
        {label}
      </div>
    </div>
  );
}