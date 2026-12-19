import type { ElementType, ReactNode } from "react";
import styles from "./Container.module.css";

interface ContainerProps {
  as?: ElementType;
  className?: string;
  children: ReactNode;
  id?: string;
}

/** 1440 max, fluid gutters. */
export function Container({ as: Tag = "div", className, children, id }: ContainerProps) {
  return (
    <Tag id={id} className={[styles.container, className].filter(Boolean).join(" ")}>
      {children}
    </Tag>
  );
}

export default Container;
