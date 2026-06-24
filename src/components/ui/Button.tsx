"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { MagneticWrapper } from "./MagneticWrapper";

type Variant = "primary" | "secondary" | "ghost";

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  variant?: Variant;
  magnetic?: boolean;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
}

const variantStyles: Record<Variant, string> = {
  primary:
    "relative bg-brand-navy text-white px-8 py-4 font-body font-semibold tracking-wide uppercase text-sm hover:bg-brand-navy-light transition-colors duration-300 after:absolute after:bottom-0 after:left-0 after:h-[3px] after:w-full after:bg-brand-yellow after:origin-left after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300 after:ease-out-expo",
  secondary:
    "relative border-2 border-brand-navy text-brand-navy px-8 py-4 font-body font-semibold tracking-wide uppercase text-sm hover:bg-brand-navy hover:text-white transition-colors duration-300",
  ghost:
    "relative text-brand-navy font-body font-semibold tracking-wide uppercase text-sm after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-brand-yellow after:origin-left after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300 after:ease-out-expo",
};

export function Button({
  children,
  href,
  variant = "primary",
  magnetic = true,
  className,
  onClick,
  type = "button",
}: ButtonProps) {
  const styles = cn(variantStyles[variant], "inline-block", className);

  const content = href ? (
    <Link href={href} className={styles}>
      {children}
    </Link>
  ) : (
    <button type={type} onClick={onClick} className={styles}>
      {children}
    </button>
  );

  if (magnetic) {
    return <MagneticWrapper maxDisplacement={6}>{content}</MagneticWrapper>;
  }

  return content;
}
