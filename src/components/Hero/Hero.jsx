import styles from "./Hero.module.css";

export default function Hero({ image, eyebrow, title, children }) {
  return (
    <section
      className={styles.hero}
      style={image ? { backgroundImage: `url(${image})` } : undefined}
    >
      <div className={styles.content}>
        {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
        <h1 className={styles.title}>{title}</h1>
        {children}
      </div>
    </section>
  );
}
