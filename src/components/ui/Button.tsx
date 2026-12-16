import React from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'darkCta' | 'white' | 'subtle';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-[#7AC11E] text-[#0A1408] hover:bg-[#6BAE16] active:scale-[0.99] border border-transparent',
  secondary:
    'bg-white text-[#0C130C] border border-[#DCE1D8] hover:bg-[#F7F9F5] active:scale-[0.99]',
  darkCta:
    'bg-[#C8F56A] text-[#07100A] hover:bg-[#BBE95A] active:scale-[0.99] border border-transparent',
  white:
    'bg-white text-[#0C130C] border border-[#E1E5DD] hover:bg-[#F7F9F5] active:scale-[0.99]',
  subtle:
    'bg-transparent text-[#0C130C] border border-transparent hover:bg-[#E7ECE2]',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-[12px] leading-none',
  md: 'px-5 py-2.5 text-[13px] leading-none',
  lg: 'px-6 py-3.5 text-[13.5px] leading-none',
};

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
  children,
  ...props
}) => {
  return (
    <button
      type="button"
      className={[
        'inline-flex items-center justify-center gap-1.5 rounded-full font-semibold transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7AC11E] focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed',
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        fullWidth ? 'w-full' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    >
      {children}
    </button>
  );
};
