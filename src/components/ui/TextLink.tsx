import Link from "next/link";
import type { ReactNode } from "react";
import styles from "./TextLink.module.css";

interface TextLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
}

/** Inline or stand-alone text link. Colour follows the surface. No arrows. */
export function TextLink({ href, children, className }: TextLinkProps) {
  const cls = [styles.link, className].filter(Boolean).join(" ");
  if (/^(https?:|mailto:|tel:)/.test(href)) {
    return (
      <a className={cls} href={href}>
        {children}
      </a>
    );
  }
  return (
    <Link className={cls} href={href}>
      {children}
    </Link>
  );
}

export default TextLink;
