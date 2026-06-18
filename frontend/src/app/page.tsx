import Link from 'next/link';
import { Flower2, Package, Truck, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const features = [
  {
    icon: Package,
    title: 'Çiçek Siparişleri',
    description: 'Düğün, kurumsal ve perakende siparişlerini dal sayısı ve teslim tarihiyle yönetin.',
  },
  {
    icon: Flower2,
    title: 'Stok & Tazelik',
    description: 'Çiçek stoklarını, soğuk oda atamasını ve tazelik durumunu anlık takip edin.',
  },
  {
    icon: Truck,
    title: 'Teslimat Planı',
    description: 'Rota, araç yükü ve teslimat tipini tek panelden planlayın ve izleyin.',
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="bp-artisan-bg pointer-events-none fixed inset-0 -z-10" aria-hidden />

      <header className="border-b border-border/60 bg-card/50">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <span className="flex items-center gap-2 font-display text-2xl">
            <Flower2 className="h-6 w-6 text-primary" aria-hidden />
            Bloom<span className="text-primary">Pulse</span>
          </span>
          <div className="flex items-center gap-3">
            <Button variant="ghost" asChild>
              <Link href="/login">Giriş</Link>
            </Button>
            <Button asChild>
              <Link href="/register">Ücretsiz Başla</Link>
            </Button>
          </div>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden">
          <div className="mx-auto max-w-6xl px-6 py-24">
            <div className="grid items-center gap-12 lg:grid-cols-2">
              <div>
                <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-secondary">
                  Premium Botanical — Çiçek Stüdyosu SaaS
                </p>
                <h1 className="font-display text-5xl leading-tight md:text-6xl">
                  Stüdyonuzun ritmini yakalayın
                </h1>
                <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                  Siparişler, çiçek stokları, teslimat planı ve düzenleme atölyelerini Excel ve
                  kağıt defterinden kurtarın. Türkiye&apos;deki çiçek stüdyoları ve butik floristler için tasarlandı.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <Button size="lg" asChild>
                    <Link href="/register">
                      14 Gün Ücretsiz Dene
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                  <Button size="lg" variant="outline" asChild>
                    <Link href="/login">Demo Giriş</Link>
                  </Button>
                </div>
              </div>
              <div className="relative hidden lg:block">
                <div className="bp-card aspect-square max-w-md rotate-3 bg-gradient-to-br from-primary/10 via-secondary/10 to-background" />
                <div className="bp-card absolute -bottom-4 -left-4 aspect-video w-48 -rotate-6 bg-card" />
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-16">
          <h2 className="font-display text-3xl">Özellikler</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div key={feature.title} className="bp-card">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-display text-xl">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </section>

        <section className="border-t border-border/60 bg-muted/30">
          <div className="mx-auto max-w-6xl px-6 py-12 text-center">
            <h2 className="font-display text-3xl">Sipariş, stok ve teslimatı tek panelde birleştirin</h2>
            <p className="mx-auto mt-3 max-w-lg text-muted-foreground">
              BloomPulse ile çiçek siparişlerinizi, stok envanterinizi ve teslimat planınızı kolayca yönetin.
            </p>
            <Button className="mt-6" size="lg" asChild>
              <Link href="/register">Hemen Başlayın</Link>
            </Button>
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-6 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} BloomPulse — Çiçek Stüdyosu Operasyon Platformu
      </footer>
    </div>
  );
}
