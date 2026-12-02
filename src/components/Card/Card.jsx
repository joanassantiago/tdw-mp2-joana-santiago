import styles from "./Card.module.css";

function join(...classNames) {
  return classNames.filter(Boolean).join(" ");
}

export default function Card({
  as: Component = "div",
  className,
  children,
  ...props
}) {
  return (
    <Component className={join(styles.card, className)} {...props}>
      {children}
    </Component>
  );
}

function CardImg({ className, alt = "", ...props }) {
  return <img className={join(styles.img, className)} alt={alt} {...props} />;
}

function CardTitle({ as: Tag = "h3", className, children }) {
  return <Tag className={join(styles.title, className)}>{children}</Tag>;
}

function CardFooter({ className, children }) {
  return <div className={className}>{children}</div>;
}

Card.Img = CardImg;
Card.Title = CardTitle;
Card.Footer = CardFooter;
