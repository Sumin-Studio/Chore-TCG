import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  isLoading?: boolean;
  loadingText?: string;
  className?: string;
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  isLoading, 
  loadingText, 
  className = '', 
  disabled,
  ...props 
}) => {
  // Padding: 20px uniform (responsive horizontal increase on desktop)
  // Font Size: 16px
  // Radius: 24px
  // Font Weight: Normal (Regular)
  // Shadow: Closer, realistic drop shadow + subtle inner shadow
  const baseStyles = "w-full font-normal uppercase tracking-wide transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center text-[16px] px-[20px] md:px-[40px] py-[20px] whitespace-nowrap rounded-[24px] shadow-[inset_0_2px_4px_rgba(0,0,0,0.05)]";
  
  // Custom realistic shadow: Closer to element, softer blur
  const dropShadow = "shadow-[0_2px_8px_rgba(0,0,0,0.15)]";

  const variants = {
    // Primary Black #424242
    primary: `bg-[#424242] text-white hover:bg-black border border-transparent ${dropShadow}`,
    // White background, text #424242
    secondary: `bg-white text-[#424242] hover:bg-slate-50 border border-slate-200 ${dropShadow}`,
    danger: "bg-red-500 text-white hover:bg-red-600",
    ghost: "bg-transparent text-[#424242] hover:text-black hover:bg-slate-100 px-4 py-2 rounded-lg !p-2 shadow-none"
  };

  return (
    <button
      disabled={isLoading || disabled}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {isLoading ? (loadingText || 'PROCESSING...') : children}
    </button>
  );
};

export default Button;