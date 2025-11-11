import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Terminal } from 'lucide-react';

type LogoProps = {
  className?: string;
};

export function Logo({ className }: LogoProps) {
  return (
    <Link href="/browse" className="flex items-center gap-2">
      <Terminal className="h-8 w-8 text-primary" />
      <h1
        className={cn(
          'font-headline text-3xl font-bold tracking-wider text-primary',
          className
        )}
      >
        SENAIFLIX
      </h1>
    </Link>
  );
}
