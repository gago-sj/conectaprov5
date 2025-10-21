'use client';
export default function Logo() {
  return (
    <div className="flex items-center gap-3">
      <img src="/logo-light.svg" alt="ConectaPro" className="h-9 w-auto block dark:hidden animate-float" />
      <img src="/logo-dark.svg" alt="ConectaPro" className="h-9 w-auto hidden dark:block animate-float" />
      <span className="font-semibold tracking-tight">ConectaPro</span>
    </div>
  );
}
