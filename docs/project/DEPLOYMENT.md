# BloomPulse — Deployment

## Demo Hesabı

- **E-posta:** demo@istanbulcicekstudyo.com
- **Şifre:** demo123456

## Ortam Değişkenleri

### Backend

| Değişken | Açıklama |
|----------|----------|
| DATABASE_URL | PostgreSQL bağlantı dizesi |
| JWT_SECRET | JWT imzalama anahtarı |
| FRONTEND_URL | Vercel frontend URL (virgülle ayrılmış çoklu origin) |

### Frontend

| Değişken | Açıklama |
|----------|----------|
| NEXT_PUBLIC_API_URL | Railway backend API URL |

## Provision Akışı

1. Fabrika PR merge → `provision-new-project.yml` tetiklenir
2. `gorkemkyolai0666/bloompulse` repo oluşturulur
3. `project-artifacts/bloompulse` kopyalanır
4. Repo CI → `npm run provision` (Railway + Vercel)
5. Migration + seed otomatik çalışır

## Smoke Test

```bash
API_URL=https://<backend>/api ./tests/integration.sh
```

## Public URL'ler

Deploy sonrası CI loglarından alınacak:

- **Frontend:** `https://bloompulse.vercel.app` (tahmini)
- **Backend:** `https://bloompulse-production.up.railway.app` (tahmini)
