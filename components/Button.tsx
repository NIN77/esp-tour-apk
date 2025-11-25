import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  glow?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  glow = false,
  className = '',
  ...props 
}) => {
  const baseStyles = "relative font-display font-bold uppercase tracking-wider transition-all duration-300 transform skew-x-[-10deg] flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-neon-blue text-black hover:bg-white hover:text-neon-blue border-2 border-neon-blue",
    secondary: "bg-neon-purple text-white hover:bg-purple-600 border-2 border-neon-purple",
    outline: "bg-transparent text-neon-blue border-2 border-neon-blue hover:bg-neon-blue/10",
    danger: "bg-red-600 text-white hover:bg-red-500 border-2 border-red-600",
    ghost: "bg-transparent text-gray-400 hover:text-white hover:bg-white/5",
  };

  const sizes = {
    sm: "px-4 py-1 text-xs",
    md: "px-6 py-2 text-sm",
    lg: "px-8 py-3 text-base",
  };

  const glowStyle = glow ? "shadow-[0_0_15px_rgba(0,243,255,0.5)] hover:shadow-[0_0_25px_rgba(0,243,255,0.8)]" : "";

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${glowStyle} ${className}`}
      {...props}
    >
      <span className="skew-x-[10deg] flex items-center gap-2">
        {children}
      </span>
    </button>
  );
};