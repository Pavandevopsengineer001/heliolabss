import Image from 'next/image';

interface LogoMarkProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const sizes = {
  sm: 'h-10 w-14',
  md: 'h-12 w-16',
  lg: 'h-14 w-20',
};

export default function LogoMark({ size = 'md', className = '' }: LogoMarkProps) {
  return (
    <span className={`relative inline-flex shrink-0 overflow-hidden rounded-lg bg-white ${sizes[size]} ${className}`}>
      <Image
        src="/heliolabs.png"
        alt="HelioLabs logo"
        fill
        sizes="96px"
        className="object-contain p-1"
        priority={size === 'lg'}
      />
    </span>
  );
}
