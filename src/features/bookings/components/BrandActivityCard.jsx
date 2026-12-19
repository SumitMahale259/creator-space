import './BrandActivityCard.css';

export default function BrandActivityCard() {
  return (
    <button className="brand-activity-card" onClick={() => window.alert('Demo: opening AI brand activity.')}>
      <span className="brand-activity-sparkle">✧</span>
      <span>Your AI agent spoke with 2 brands — Zomato and Lenskart</span>
      <strong>View all <b>›</b></strong>
    </button>
  );
}
