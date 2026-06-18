'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  ShoppingBag,
  Flower2,
  Truck,
  GraduationCap,
  Leaf,
  Building2,
  LogOut,
  Sun,
  Moon,
} from 'lucide-react';
import { useAuth } from '@/lib/auth-context';
import { useTheme } from '@/lib/theme-context';
import { Button } from '@/components/ui/button';

const navItems = [
  { href: '/dashboard', label: 'Panel', icon: LayoutDashboard },
  { href: '/orders', label: 'Siparişler', icon: ShoppingBag },
  { href: '/stems', label: 'Stok', icon: Flower2 },
  { href: '/deliveries', label: 'Teslimat', icon: Truck },
  { href: '/workshops', label: 'Atölyeler', icon: GraduationCap },
  { href: '/varieties', label: 'Çeşitler', icon: Leaf },
  { href: '/firm', label: 'Stüdyo', icon: Building2 },
];

interface AppLayoutProps {
  children: React.ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  const pathname = usePathname();
  const { firm, user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen bp-botanical-bg lg:flex">
      <aside className="fixed bottom-0 left-0 right-0 z-40 flex gap-0 overflow-x-auto border-t border-border/60 bg-card/95 backdrop-blur-sm lg:static lg:w-64 lg:flex-col lg:border-r lg:border-t-0 lg:px-4 lg:py-6">
        <div className="hidden px-2 pb-6 lg:block">
          <p className="font-display text-2xl leading-none">
            Bloom<span className="text-primary">Pulse</span>
          </p>
          <p className="mt-2 text-xs text-muted-foreground">{firm?.name ?? 'Çiçek Stüdyosu'}</p>
        </div>

        <nav className="flex flex-1 gap-0 lg:flex-col lg:gap-1" aria-label="Ana menü">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="bp-sidebar-link min-w-[4.5rem] flex-1 flex-col gap-1 px-2 py-2.5 text-[10px] lg:min-w-0 lg:flex-row lg:text-sm"
                data-active={active}
                aria-current={active ? 'page' : undefined}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </aside>

      <div className="flex min-h-screen flex-1 flex-col pb-16 lg:pb-0">
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-border/50 bg-card/70 px-4 py-4 backdrop-blur-md sm:px-6 lg:px-8">
          <div className="lg:hidden">
            <p className="font-display text-xl">
              Bloom<span className="text-primary">Pulse</span>
            </p>
          </div>
          <div className="ml-auto flex items-center gap-2">
            {user && (
              <span className="hidden text-sm text-muted-foreground md:inline">
                {user.firstName} {user.lastName}
              </span>
            )}
            <Button variant="ghost" size="sm" onClick={toggleTheme} aria-label="Tema değiştir">
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </Button>
            <Button variant="ghost" size="sm" onClick={logout} aria-label="Çıkış yap">
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </header>

        <main className="relative flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
          <div className="bp-petal-accent" aria-hidden />
          {children}
        </main>
      </div>
    </div>
  );
}
