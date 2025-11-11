import Link from 'next/link';
import { cn } from '@/lib/utils';

type LogoProps = {
  className?: string;
};

export function Logo({ className }: LogoProps) {
  return (
    <Link href="/browse">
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
