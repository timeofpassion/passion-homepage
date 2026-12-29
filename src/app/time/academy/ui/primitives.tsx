"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import styles from "../academy.module.css";

export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));
const buttonVariants = cva(styles.button, {
  variants: {
    variant: { default: styles.primary, outline: styles.outline, ghost: styles.ghost, secondary: styles.secondary },
    size: { default: styles.normal, sm: styles.small, lg: styles.large, icon: styles.iconButton },
  },
  defaultVariants: { variant: "default", size: "default" },
});
type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & VariantProps<typeof buttonVariants> & {asChild?: boolean};
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(({className, variant, size, asChild, ...props}, ref) => {
  const Comp = asChild ? Slot : "button";
  return <Comp ref={ref} className={cn(buttonVariants({variant,size}),className)} {...props}/>;
});
Button.displayName = "Button";

export const Card = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({className,...props},ref) => <div ref={ref} className={cn(styles.card,className)} {...props}/>);
Card.displayName = "Card";
export const CardHeader = ({className,...props}: React.HTMLAttributes<HTMLDivElement>) => <div className={cn(styles.cardHeader,className)} {...props}/>;
export const CardTitle = ({className,...props}: React.HTMLAttributes<HTMLHeadingElement>) => <h3 className={cn(styles.cardTitle,className)} {...props}/>;
export const CardDescription = ({className,...props}: React.HTMLAttributes<HTMLParagraphElement>) => <p className={cn(styles.muted,className)} {...props}/>;
export const CardContent = ({className,...props}: React.HTMLAttributes<HTMLDivElement>) => <div className={cn(styles.cardContent,className)} {...props}/>;
export const Badge = ({className,...props}: React.HTMLAttributes<HTMLSpanElement>) => <span className={cn(styles.badge,className)} {...props}/>;
export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(({className,...props},ref) => <input ref={ref} className={cn(styles.input,className)} {...props}/>);
Input.displayName = "Input";
