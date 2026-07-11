import React from 'react';

interface ButtonProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: 'primary' | 'outline' | 'white' | 'green';
  className?: string;
  children?: React.ReactNode;
  href?: string;
}

export function Button({ variant = 'primary', className = '', children, ...props }: ButtonProps) {
  const baseStyle = "inline-flex items-center justify-center font-bold px-4 py-3 sm:px-7 sm:py-3.5 rounded-lg sm:rounded cursor-pointer transition-all duration-300 focus-visible:outline-3 focus-visible:outline-[#99BDF0] focus-visible:outline-offset-2 text-[13.5px] sm:text-[15px] no-underline text-center active:scale-95";
  const variants = {
    primary: "bg-primary text-[#ffffff] dark:text-[#0A1128] hover:bg-primary-hover hover:scale-105 hover:shadow-xl hover:shadow-primary/30",
    outline: "bg-transparent text-primary border border-primary hover:bg-primary-tint hover:scale-105 hover:shadow-lg",
    white: "bg-white text-navy dark:text-[#00255D] hover:bg-gray-50 hover:scale-105 hover:shadow-lg border border-gray-200",
    green: "bg-[#25D366] text-[#ffffff] dark:text-[#0A1128] hover:bg-[#1DA851] hover:scale-105 hover:shadow-xl hover:shadow-[#25D366]/30"
  };
  
  return (
    <a className={`${baseStyle} ${variants[variant]} ${className}`} {...props}>
      {children}
    </a>
  );
}

export function Eyebrow({ children, color = 'blue', className = '' }: { children: React.ReactNode, color?: 'blue'|'purple'|'teal'|'orange'|'green'|'pink'|'gold', className?: string }) {
  const colors = {
    blue: "text-primary bg-primary-tint",
    purple: "text-purple bg-purple-tint",
    teal: "text-teal bg-teal-tint",
    orange: "text-orange bg-orange-tint",
    green: "text-green bg-green-tint",
    pink: "text-pink bg-pink-tint",
    gold: "text-gold bg-gold-tint",
  };
  
  return (
    <span className={`inline-flex items-center gap-1.5 text-[10px] sm:text-[13px] font-bold tracking-[0.5px] sm:tracking-[0.6px] px-2.5 py-1 sm:px-3.5 sm:py-1.5 rounded-full mb-2.5 sm:mb-4 uppercase ${colors[color]} ${className}`}>
      {children}
    </span>
  );
}

export function SectionHeading({ children, className = '' }: { children: React.ReactNode, className?: string }) {
  return <h2 className={`text-[20px] sm:text-[36px] md:text-[30px] lg:text-[36px] font-normal leading-[1.15] tracking-[-0.5px] mb-1.5 sm:mb-3 ${className}`}>{children}</h2>;
}

export function SectionSub({ children, className = '' }: { children: React.ReactNode, className?: string }) {
  return <p className={`text-[13.5px] sm:text-[18px] text-muted max-w-[640px] mb-4.5 sm:mb-11 ${className}`}>{children}</p>;
}
