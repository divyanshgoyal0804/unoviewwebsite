import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import styles from "./Button.module.css";

interface ButtonProps {
  href?: string;
  variant?: "primary" | "secondary";
  surface?: "dark" | "light" | "signal";
  children: ReactNode;
  className?: string;
  type?: ButtonHTMLAttributes<HTMLButtonElement>["type"];
  disabled?: boolean;
  onClick?: ButtonHTMLAttributes<HTMLButtonElement>["onClick"];
  /** Fills the available width (mobile forms) */
  block?: boolean;
}

/** A link when `href` is given, otherwise a real button. */
export function Button({
  href,
  variant = "primary",
  surface = "light",
  children,
  className,
  type = "button",
  disabled,
  onClick,
  block,
}: ButtonProps) {
  const cls = [styles.button, styles[variant], styles[surface], block ? styles.block : "", className]
    .filter(Boolean)
    .join(" ");
  if (href) {
    const external = /^(https?:|mailto:|tel:)/.test(href);
    return external ? (
      <a className={cls} href={href}>
        {children}
      </a>
    ) : (
      <Link className={cls} href={href}>
        {children}
      </Link>
    );
  }
  return (
    <button className={cls} type={type} disabled={disabled} onClick={onClick}>
      {children}
    </button>
  );
}

export default Button;
