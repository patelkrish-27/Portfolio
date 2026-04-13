import { ReactNode } from "react";

interface OutlineButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  target?: string;
}

export default function OutlineButton({
  children,
  href,
  onClick,
  className = "",
  target,
}: OutlineButtonProps) {
  const classes = `inline-flex items-center justify-center gap-2 border border-accent text-accent hover:bg-accent hover:text-white font-semibold px-5 sm:px-6 py-3 rounded-xl text-sm sm:text-base whitespace-normal text-center transition-all duration-300 hover:shadow-[0_0_24px_rgba(29,185,84,0.25)] ${className}`;

  if (href) {
    return (
      <a href={href} target={target} rel={target === "_blank" ? "noopener noreferrer" : undefined} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
