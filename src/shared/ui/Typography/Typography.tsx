import clsx from "clsx";
import type { TVariant, TFont, TColor } from "./types";
import styles from "./typography.module.scss";
import React from "react";

// Текстовые теги, которые можно использовать в компоненте Typography
type TextTags = "p" | "span" | "h1" | "h2" | "h3" | "h4" | "h5" | "h6";

//Валидация тегов, которые указаны выше
type ValidTags = Extract<keyof HTMLElementTagNameMap, TextTags>;

type TTypographyProps<T extends ValidTags> = {
  as?: T;
  children: React.ReactNode;
  variant?: TVariant;
  font?: TFont;
  color?: TColor;
  className?: string;
} & Omit<React.ComponentPropsWithRef<T>, "as" | "children" | "className">;

const Typography = <T extends ValidTags = "p">({
  as = "p" as T,
  variant = "text_base",
  font = "font-primary",
  color = "color-default",
  children,
  className,
  ...rest
}: TTypographyProps<T>) => {
  const Tag = as as React.ElementType;
  const classes = clsx(styles[variant], styles[font], styles[color], className);

  return (
    <Tag className={classes} {...rest}>
      {children}
    </Tag>
  );
};

export default Typography;
