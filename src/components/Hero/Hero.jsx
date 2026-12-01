import styles from "./Hero.module.css";

export default function Hero({ image, sideImage, eyebrow, title, children }) {
  return (
    <section
      className={styles.hero}
      style={image ? { backgroundImage: `url(${image})` } : undefined}
    >
      <div className={styles.content}>
        <div className={styles.text}>
          {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
          <h1 className={styles.title}>{title}</h1>
          {children}
        </div>

        {sideImage && (
          <div className={styles.side}>
            <img src={sideImage} alt="" className={styles.sideImage} />
          </div>
        )}
      </div>
    </section>
  );
}
