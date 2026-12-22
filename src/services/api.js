const API_URL = 'http://localhost:5000/api';

async function request(endpoint, options = {}) {
  const response = await fetch(`${API_URL}${endpoint}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error || 'İşlem sırasında bir hata oluştu.');
  }
  return data;
}

export const api = {
  signup: (userData) =>
    request('/signup', {
      method: 'POST',
      body: JSON.stringify({
        full_name: userData.full_name,
        email: userData.email,
        password: userData.password,
        security_question: userData.security_question,
        security_answer: userData.security_answer,
      }),
    }),

  signin: (credentials) =>
    request('/signin', {
      method: 'POST',
      body: JSON.stringify(credentials),
    }),

  getSecurityQuestion: (email) =>
    request('/forgot-password/question', {
      method: 'POST',
      body: JSON.stringify({ email }),
    }),

  forgotPassword: (payload) =>
    request('/forgot-password', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  changePassword: (payload) =>
    request('/change-password', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  createUserByAdmin: (payload) =>
    request('/admin/users', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  simulateOverdue: (loan_id) =>
    request('/admin/simulate-overdue', {
      method: 'POST',
      body: JSON.stringify({ loan_id }),
    }),

  getBooks: () => request('/books'),
  addBook: (bookData) =>
    request('/books', {
      method: 'POST',
      body: JSON.stringify(bookData),
    }),
  updateBook: (id, bookData) =>
    request(`/books/${id}`, {
      method: 'PUT',
      body: JSON.stringify(bookData),
    }),
  deleteBook: (id) =>
    request(`/books/${id}`, {
      method: 'DELETE',
    }),

  borrowBook: (user_id, book_id) =>
    request('/borrow', {
      method: 'POST',
      body: JSON.stringify({ user_id, book_id }),
    }),
  returnBook: (loan_id) =>
    request('/return', {
      method: 'POST',
      body: JSON.stringify({ loan_id }),
    }),
  reserveBook: (user_id, book_id) =>
    request('/reserve', {
      method: 'POST',
      body: JSON.stringify({ user_id, book_id }),
    }),

  getLoans: () => request('/loans'),
  getReservations: () => request('/reservations'),
  getUsers: () => request('/users'),
};