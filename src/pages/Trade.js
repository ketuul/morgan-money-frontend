import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { buyStock, sellStock, getPrice } from '../api/api';

export default function Trade() {
  const [ticker, setTicker] = useState('');
  const [quantity, setQuantity] = useState('');
  const [livePrice, setLivePrice] = useState(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const accountId = localStorage.getItem('accountId');

  const checkPrice = async () => {
    if (!ticker) return;
    setLoading(true);
    setError('');
    setLivePrice(null);
    try {
      const res = await getPrice(ticker.toUpperCase());
      setLivePrice(res.data);
    } catch (err) {
      setError('Could not fetch price. Check the ticker symbol.');
    }
    setLoading(false);
  };

  const handleBuy = async () => {
    if (!ticker || !quantity) return;
    setLoading(true);
    setMessage('');
    setError('');
    try {
      const res = await buyStock(accountId, ticker.toUpperCase(), quantity);
      setMessage(res.data);
    } catch (err) {
      setError('Trade failed. Please try again.');
    }
    setLoading(false);
  };

  const handleSell = async () => {
    if (!ticker || !quantity) return;
    setLoading(true);
    setMessage('');
    setError('');
    try {
      const res = await sellStock(accountId, ticker.toUpperCase(), quantity);
      setMessage(res.data);
    } catch (err) {
      setError('Trade failed. Please try again.');
    }
    setLoading(false);
  };

  const examples = [
    { label: 'AAPL', desc: 'Apple Stock' },
    { label: 'TSLA', desc: 'Tesla Stock' },
    { label: 'GOOGL', desc: 'Google Stock' },
    { label: 'USD/EUR', desc: 'US Dollar to Euro' },
    { label: 'GBP/JPY', desc: 'British Pound to Yen' },
    { label: 'USD/GBP', desc: 'US Dollar to Pound' },
  ];

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.logo}>Morgan Money</h1>
        <button style={styles.backBtn} onClick={() => navigate('/dashboard')}>
          Back to Portfolio
        </button>
      </div>

      <div style={styles.layout}>
        <div style={styles.card}>
          <h2 style={styles.title}>Place a Trade</h2>
          <p style={styles.hint}>Enter a stock ticker or a forex pair like USD/EUR</p>

          <label style={styles.label}>Ticker / Forex Pair</label>
          <div style={styles.row}>
            <input
              style={{ ...styles.input, flex: 1, marginBottom: 0 }}
              placeholder="e.g. AAPL or USD/EUR"
              value={ticker}
              onChange={e => setTicker(e.target.value.toUpperCase())}
            />
            <button style={styles.priceBtn} onClick={checkPrice} disabled={loading}>
              Check Price
            </button>
          </div>

          {livePrice && (
            <div style={styles.priceBox}>
              <p style={styles.priceText}>{livePrice}</p>
            </div>
          )}

          <label style={styles.label}>Quantity</label>
          <input
            style={styles.input}
            placeholder="Number of units"
            type="number"
            value={quantity}
            onChange={e => setQuantity(e.target.value)}
          />

          <div style={styles.buttonRow}>
            <button style={styles.buyBtn} onClick={handleBuy} disabled={loading}>
              {loading ? 'Processing...' : 'Buy'}
            </button>
            <button style={styles.sellBtn} onClick={handleSell} disabled={loading}>
              {loading ? 'Processing...' : 'Sell'}
            </button>
          </div>

          {message && <div style={styles.success}>{message}</div>}
          {error && <div style={styles.error}>{error}</div>}
        </div>

        <div style={styles.examplesCard}>
          <h3 style={styles.examplesTitle}>Quick Select</h3>
          {examples.map(ex => (
            <button
              key={ex.label}
              style={styles.exampleBtn}
              onClick={() => setTicker(ex.label)}>
              <span style={styles.exampleLabel}>{ex.label}</span>
              <span style={styles.exampleDesc}>{ex.desc}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: { minHeight: '100vh', background: '#0a0e1a', padding: '24px 32px', color: '#fff' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 },
  logo: { color: '#fff', fontSize: 24, fontWeight: 700, margin: 0 },
  backBtn: { padding: '10px 24px', background: 'transparent', color: '#6b7280', border: '1px solid #2d3748', borderRadius: 8, cursor: 'pointer' },
  layout: { display: 'flex', gap: 24, alignItems: 'flex-start' },
  card: { flex: 1, maxWidth: 480, background: '#141824', borderRadius: 16, padding: 32, border: '1px solid #2d3748' },
  title: { color: '#fff', fontSize: 20, fontWeight: 600, margin: '0 0 8px' },
  hint: { color: '#6b7280', fontSize: 13, margin: '0 0 24px' },
  label: { color: '#6b7280', fontSize: 13, display: 'block', marginBottom: 8, marginTop: 16 },
  row: { display: 'flex', gap: 8, marginBottom: 16 },
  input: { width: '100%', padding: '12px 16px', background: '#1e2433', border: '1px solid #2d3748', borderRadius: 8, color: '#fff', fontSize: 14, marginBottom: 0, boxSizing: 'border-box' },
  priceBtn: { padding: '12px 16px', background: '#1e2433', color: '#6b7280', border: '1px solid #2d3748', borderRadius: 8, cursor: 'pointer', whiteSpace: 'nowrap' },
  priceBox: { background: '#1e2433', borderRadius: 8, padding: '12px 16px', marginBottom: 8, border: '1px solid #10b981' },
  priceText: { color: '#10b981', fontSize: 15, fontWeight: 600, margin: 0 },
  buttonRow: { display: 'flex', gap: 12, marginTop: 24 },
  buyBtn: { flex: 1, padding: '14px 0', background: '#10b981', color: '#fff', border: 'none', borderRadius: 8, fontSize: 16, fontWeight: 600, cursor: 'pointer' },
  sellBtn: { flex: 1, padding: '14px 0', background: '#ef4444', color: '#fff', border: 'none', borderRadius: 8, fontSize: 16, fontWeight: 600, cursor: 'pointer' },
  success: { marginTop: 16, padding: '12px 16px', background: '#064e3b', borderRadius: 8, color: '#10b981', fontSize: 14 },
  error: { marginTop: 16, padding: '12px 16px', background: '#450a0a', borderRadius: 8, color: '#ef4444', fontSize: 14 },
  examplesCard: { width: 220, background: '#141824', borderRadius: 16, padding: 24, border: '1px solid #2d3748' },
  examplesTitle: { color: '#fff', fontSize: 15, fontWeight: 600, margin: '0 0 16px' },
  exampleBtn: { width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 12px', background: '#1e2433', border: '1px solid #2d3748', borderRadius: 8, cursor: 'pointer', marginBottom: 8, color: '#fff' },
  exampleLabel: { fontSize: 13, fontWeight: 600, color: '#fff' },
  exampleDesc: { fontSize: 11, color: '#6b7280' },
};
