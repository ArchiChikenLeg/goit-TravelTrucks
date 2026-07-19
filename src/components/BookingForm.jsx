import { useState } from 'react';

export default function BookingForm({ camperName }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [date, setDate] = useState('');
  const [message, setMessage] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSuccess(true);
    setName('');
    setEmail('');
    setDate('');
    setMessage('');
  };

  return (
    <section className="booking-form-card">
      <h2>Забронювати кемпер</h2>
      <p>Кемпер: <strong>{camperName}</strong></p>
      <form onSubmit={handleSubmit} className="booking-form">
        <label>
          Ім'я
          <input value={name} onChange={(e) => setName(e.target.value)} required />
        </label>
        <label>
          Email
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </label>
        <label>
          Дата початку
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
        </label>
        <label>
          Повідомлення
          <textarea value={message} onChange={(e) => setMessage(e.target.value)} rows="4" />
        </label>
        <button className="button button-primary" type="submit">Забронювати</button>
        {success && <div className="notification success">Бронювання успішно відправлено!</div>}
      </form>
    </section>
  );
}
