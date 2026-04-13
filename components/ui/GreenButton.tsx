import { ReactNode } from "react";

interface GreenButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  target?: string;
  type?: "button" | "submit";
  disabled?: boolean;
}

export default function GreenButton({
  children,
  href,
  onClick,
  className = "",
  target,
  type = "button",
  disabled = false,
}: GreenButtonProps) {
  const classes = `inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-dark text-white font-semibold px-5 sm:px-6 py-3 rounded-xl text-sm sm:text-base whitespace-normal text-center transition-all duration-300 hover:shadow-[0_0_24px_rgba(29,185,84,0.25)] disabled:opacity-50 disabled:cursor-not-allowed ${className}`;

  if (href) {
    return (
      <a href={href} target={target} rel={target === "_blank" ? "noopener noreferrer" : undefined} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes} disabled={disabled}>
      {children}
    </button>
  );
}
