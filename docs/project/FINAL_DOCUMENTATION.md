# BloomPulse — Final Documentation

## Özet

BloomPulse, çiçekçi ve etkinlik floristik stüdyoları için operasyon SaaS platformudur.

## Demo

- E-posta: demo@istanbulcicekstudyo.com
- Şifre: demo123456

## Artefakt

`project-artifacts/bloompulse/`

## Kuyruk

`projects/project-queue/bloompulse.json`

## API Modülleri

| Modül | Endpoint | Açıklama |
|-------|----------|----------|
| Orders | /api/orders | Çiçek siparişleri |
| Stems | /api/stems | Stok lotları |
| Deliveries | /api/deliveries | Teslimat planı |
| Workshops | /api/workshops | Düzenleme atölyeleri |
| Varieties | /api/varieties | Çiçek çeşit kataloğu |

## Tasarım

Premium Botanical — Playfair Display + Source Sans 3, moss #2D5A4A, sidebar navigasyon.

## Deploy

PR merge → provision-new-project.yml → gorkemkyolai0666/bloompulse → CI provision.
