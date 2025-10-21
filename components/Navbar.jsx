'use client';
import Link from 'next/link';
import ThemeToggle from './ThemeToggle';
import Logo from './Logo';

const links = [
  { href: '/', label: 'Início' },
  { href: '/solicitar-orcamento', label: 'Solicitar Orçamento' },
  { href: '/profissionais', label: 'Profissionais' },
  { href: '/suporte', label: 'Suporte' },
  { href: '/contato', label: 'Contato' },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 backdrop-blur bg-white/70 dark:bg-[#0b1220]/60 border-b border-gray-200/60 dark:border-white/10">
      <nav className="container-max h-16 flex items-center justify-between">
        <Link href="/" className="hover:opacity-90"><Logo /></Link>
        <div className="hidden md:flex items-center gap-6 text-sm">
          {links.map(l => (
            <Link key={l.href} href={l.href} className="hover:text-brand-600 dark:hover:text-white transition">
              {l.label}
            </Link>
          ))}
        </div>
        <ThemeToggle />
      </nav>
    </header>
  );
}
