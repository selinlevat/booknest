import React, { useState } from 'react';
import { api } from '../services/api';

const SECURITY_QUESTIONS = [
  'En sevdiğiniz kitap türü nedir?',
  'İlk evcil hayvanınızın adı nedir?',
  'İlkokul öğretmeninizin adı nedir?',
  'Doğduğunuz şehir neresidir?',
  'En sevdiğiniz yazar kimdir?',
];

function AuthPage({ onLogin, showAlert }) {
  const [mode, setMode] = useState('signin');
  const [forgotStep, setForgotStep] = useState(1);
  const [fetchedQuestion, setFetchedQuestion] = useState('');

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [securityQuestion, setSecurityQuestion] = useState(SECURITY_QUESTIONS[0]);
  const [securityAnswer, setSecurityAnswer] = useState('');

  const [loading, setLoading] = useState(false);
  const [inlineMsg, setInlineMsg] = useState(null);

  const notify = (type, title, message) => {
    setInlineMsg({ type, text: message });
    if (typeof showAlert === 'function') {
      showAlert({ type, title, message });
    }
  };

  const switchMode = (targetMode) => {
    setMode(targetMode);
    setForgotStep(1);
    setFetchedQuestion('');
    setPassword('');
    setConfirmPassword('');
    setSecurityAnswer('');
    setInlineMsg(null);
  };

  const formatError = (err) => {
    if (err.message === 'Failed to fetch') {
      return 'Backend sunucusuna (localhost:5000) ulaşılamıyor. Terminalde "node backend/server.js" komutunun çalıştığından emin olun.';
    }
    return err.message;
  };

  const handleFetchQuestion = async (e) => {
    e.preventDefault();
    setInlineMsg(null);
    setLoading(true);
    try {
      const res = await api.getSecurityQuestion(email);
      setFetchedQuestion(res.security_question);
      setForgotStep(2);
    } catch (err) {
      notify('error', 'Güvenlik Sorusu Alınamadı', formatError(err));
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setInlineMsg(null);
    if (password !== confirmPassword) {
      notify('error', 'Şifreler Eşleşmiyor', 'Girdiğiniz yeni şifre ve şifre tekrarı aynı olmalıdır.');
      return;
    }
    setLoading(true);
    try {
      const res = await api.forgotPassword({
        email,
        security_answer: securityAnswer,
        new_password: password,
      });
      switchMode('signin');
      notify('success', 'Şifre Sıfırlandı', res.message);
    } catch (err) {
      notify('error', 'Doğrulama Hatası', formatError(err));
    } finally {
      setLoading(false);
    }
  };

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setInlineMsg(null);
    setLoading(true);
    try {
      if (mode === 'signup') {
        const user = await api.signup({
          full_name: fullName,
          email,
          password,
          security_question: securityQuestion,
          security_answer: securityAnswer,
        });
        notify('success', 'Kayıt Tamamlandı', `Hoş geldiniz ${user.full_name}!`);
        onLogin(user);
      } else {
        const user = await api.signin({ email, password });
        onLogin(user);
      }
    } catch (err) {
      notify('error', mode === 'signup' ? 'Kayıt Başarısız' : 'Giriş Başarısız', formatError(err));
    } finally {
      setLoading(false);
    }
  };

  const quickFill = (demoEmail, demoPass) => {
    switchMode('signin');
    setEmail(demoEmail);
    setPassword(demoPass);
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <div className="auth-brand">
          <span className="brand-logo">BookNest</span>
          <p className="brand-subtitle">Üniversite & Okuma Salonu Kütüphane Sistemi</p>
        </div>

        <div className="auth-tabs auth-tabs-three">
          <button
            type="button"
            className={mode === 'signin' ? 'auth-tab active' : 'auth-tab'}
            onClick={() => switchMode('signin')}
          >
            Giriş Yap
          </button>
          <button
            type="button"
            className={mode === 'signup' ? 'auth-tab active' : 'auth-tab'}
            onClick={() => switchMode('signup')}
          >
            Öğrenci Kayıt
          </button>
          <button
            type="button"
            className={mode === 'forgot' ? 'auth-tab active' : 'auth-tab'}
            onClick={() => switchMode('forgot')}
          >
            Şifremi Unuttum
          </button>
        </div>

        {inlineMsg && (
          <div className={inlineMsg.type === 'error' ? 'auth-inline auth-inline-error' : 'auth-inline auth-inline-success'}>
            {inlineMsg.text}
          </div>
        )}

        {mode === 'forgot' && forgotStep === 1 && (
          <form className="auth-form" onSubmit={handleFetchQuestion}>
            <div className="form-group">
              <label>Kayıtlı E-Posta Adresiniz</label>
              <input
                type="email"
                placeholder="ornek@booknest.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
              {loading ? 'Kontrol Ediliyor...' : 'Güvenlik Sorusunu Getir'}
            </button>
          </form>
        )}

        {mode === 'forgot' && forgotStep === 2 && (
          <form className="auth-form" onSubmit={handleResetPassword}>
            <div className="security-question-box">
              <div className="security-question-label">
                Güvenlik Sorunuz ({email}):
              </div>
              <strong>{fetchedQuestion}</strong>
            </div>

            <div className="form-group">
              <label>Güvenlik Sorusu Cevabınız</label>
              <input
                type="text"
                placeholder="Kayıt olurken yazdığınız cevabı girin"
                value={securityAnswer}
                onChange={(e) => setSecurityAnswer(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Yeni Şifre</label>
              <input
                type="password"
                placeholder="En az 4 karakter"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Yeni Şifre (Tekrar)</label>
              <input
                type="password"
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
              {loading ? 'Kaydediliyor...' : 'Cevabı Doğrula ve Yeni Şifre Belirle'}
            </button>

            <button
              type="button"
              className="btn btn-secondary btn-full btn-stack"
              onClick={() => {
                setForgotStep(1);
                setInlineMsg(null);
              }}
            >
              Farklı E-Posta Gir
            </button>
          </form>
        )}

        {mode !== 'forgot' && (
          <form className="auth-form" onSubmit={handleAuthSubmit}>
            {mode === 'signup' && (
              <div className="form-group">
                <label>Ad Soyad</label>
                <input
                  type="text"
                  placeholder="Adınız ve soyadınız"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                />
              </div>
            )}

            <div className="form-group">
              <label>E-Posta Adresi</label>
              <input
                type="email"
                placeholder="ornek@booknest.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Şifre</label>
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            {mode === 'signup' && (
              <>
                <div className="form-group">
                  <label>Güvenlik Sorusu Seçin</label>
                  <select
                    value={securityQuestion}
                    onChange={(e) => setSecurityQuestion(e.target.value)}
                    className="question-select"
                  >
                    {SECURITY_QUESTIONS.map((q) => (
                      <option key={q} value={q}>
                        {q}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label>Güvenlik Sorusu Cevabı</label>
                  <input
                    type="text"
                    placeholder="Güvenlik sorunuzun cevabı"
                    value={securityAnswer}
                    onChange={(e) => setSecurityAnswer(e.target.value)}
                    required
                  />
                </div>
              </>
            )}

            <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
              {loading
                ? 'İşleniyor...'
                : mode === 'signup'
                ? 'Öğrenci Hesabı Oluştur ve Giriş Yap'
                : 'Sisteme Giriş Yap'}
            </button>
          </form>
        )}

        <div className="demo-box">
          <p className="demo-title">Kayıtlı hesaplarla giriş</p>
          <div className="demo-buttons">
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => quickFill('user@booknest.com', 'user123')}
            >
              Öğrenci Girişi
            </button>
            <button
              type="button"
              className="btn btn-nude btn-sm"
              onClick={() => quickFill('admin@booknest.com', 'admin123')}
            >
              Admin Girişi
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AuthPage;