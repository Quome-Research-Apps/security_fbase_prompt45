import Link from 'next/link';
import { Briefcase } from 'lucide-react';

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2" prefetch={false}>
      <Briefcase className="h-6 w-6 text-primary" />
      <span className="font-headline text-xl font-semibold">ConnectSphere</span>
    </Link>
  );
}
