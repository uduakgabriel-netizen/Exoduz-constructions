import React from 'react';
import Image from 'next/image';

interface LogoProps {
  className?: string;
  variant?: 'light' | 'dark';
}

export const Logo: React.FC<LogoProps> = ({ className }) => {
  return (
    <div className={`relative flex items-center ${className}`}>
      <Image 
        src="/images/logo.jpg" 
        alt="EXODUZ CIVIL CONSTRUCTION" 
        width={180} 
        height={60} 
        className="h-8 md:h-12 lg:h-16 w-auto object-contain"
        priority
      />
    </div>
  );
};

export default Logo;
