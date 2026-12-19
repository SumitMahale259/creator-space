import './Button.css';

export default function Button({ children, href, variant = 'primary', onClick }) {
  return (
    <a className={`hero-button hero-button--${variant}`} href={href} onClick={onClick}>
      {children}
    </a>
  );
}
