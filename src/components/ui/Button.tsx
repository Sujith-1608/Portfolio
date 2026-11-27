import { motion } from 'framer-motion';
import type { ReactNode, ButtonHTMLAttributes, AnchorHTMLAttributes } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';

interface BaseProps {
  variant?: ButtonVariant;
  children: ReactNode;
  className?: string;
  magnetic?: boolean;
}

type ButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: never };

type LinkProps = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

const variants: Record<ButtonVariant, string> = {
  primary:
    'bg-accent text-white hover:bg-accent-light border border-accent/20 shadow-[0_0_24px_rgba(99,102,241,0.25)]',
  secondary:
    'bg-transparent text-text border border-subtle hover:border-white/20 hover:bg-white/[0.03]',
  ghost: 'bg-transparent text-text-secondary hover:text-text hover:bg-white/[0.04]',
};

export function Button({
  variant = 'primary',
  children,
  className = '',
  magnetic = false,
  href,
  ...props
}: ButtonProps | LinkProps) {
  const reducedMotion = useReducedMotion();
  const baseClasses = `inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg ${variants[variant]} ${className}`;

  const hoverClass = magnetic && !reducedMotion ? 'hover:scale-[1.02] active:scale-[0.98]' : '';

  if (href) {
    const isExternal = href.startsWith('http') || href.startsWith('mailto');
    const { download, ...anchorProps } = props as AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <motion.a
        href={href}
        className={`${baseClasses} ${hoverClass}`}
        download={download}
        {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...(anchorProps as Record<string, unknown>)}
      >
        {children}
      </motion.a>
    );
  }

  const buttonProps = props as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <motion.button
      type={buttonProps.type ?? 'button'}
      className={`${baseClasses} ${hoverClass}`}
      {...(buttonProps as Record<string, unknown>)}
    >
      {children}
    </motion.button>
  );
}
