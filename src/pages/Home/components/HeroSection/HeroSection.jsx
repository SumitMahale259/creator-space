import './HeroSection.css';
import Button from '../../../../components/ui/Button/Button';

export default function HeroSection() {
  return (
    <section className="hero-section">
      <div className="hero-copy">
        <p className="hero-eyebrow">PLACEHOLDER EYEBROW TEXT</p>
        <h1 className="hero-heading">Lo-Fi Dummy Headline Goes<br className="desktop-break" /> Here</h1>
        <p className="hero-description">
          Placeholder supporting copy for the dummy landing page. This
          <br className="desktop-break" /> text stands in for real messaging until content is finalized.
        </p>
        <div className="hero-actions">
          <Button href="#get-started" variant="primary">Get Started</Button>
          <Button href="#learn-more" variant="secondary">Learn More</Button>
        </div>
      </div>

      <div className="image-placeholder" role="img" aria-label="Image placeholder">
        <span>IMAGE PLACEHOLDER</span>
      </div>
    </section>
  );
}
