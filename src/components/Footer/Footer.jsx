import styles from './Footer.module.css';

export default function Footer({ footer }) {
  if (!footer.show) return null;

  return (
    <footer className={styles.footer}>
      {footer.brand && <p className={styles.brand}>{footer.brand}</p>}
      {footer.tagline && <p className={styles.tagline}>{footer.tagline}</p>}
      {footer.links?.length > 0 && (
        <ul className={styles.links}>
          {footer.links.map((link) => (
            <li key={link.href}>
              <a href={link.href} rel="noopener noreferrer">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </footer>
  );
}
