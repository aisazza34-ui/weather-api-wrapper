# Weather API Wrapper Service

Penyedia layanan API Wrapper cuaca berbasis Node.js dan Express.js yang terintegrasi dengan Visual Crossing Weather API, dilengkapi sistem in-memory caching Redis, rate limiting, dan validasi input.

## Fitur Utama
- **Weather Data Wrapping:** Mengambil data cuaca aktual dan mentransformasi format respon menjadi ringkas[cite: 3].
- **In-Memory Caching (Redis):** Mengoptimalkan performa response dan menghemat kuota panggil API luar dengan TTL 12 jam[cite: 3].
- **Cache Status Header:** Menyediakan kustom HTTP Header `X-Cache` (`HIT` / `MISS`) untuk transparansi caching[cite: 3].
- **Security & Rate Limiting:** Pembatasan frekuensi request hingga 100 request per 15 menit per IP[cite: 3].
- **Defensive Input Validation:** Mencegah panggilan API luar dari input nama kota yang tidak valid[cite: 3].
- **Comprehensive Error Handling:** Penanganan error terstruktur sesuai status code HTTP standard[cite: 3].

## Tech Stack
- **Runtime:** Node.js[cite: 3]
- **Framework:** Express.js[cite: 3]
- **HTTP Client:** Axios[cite: 3]
- **In-Memory Store:** Redis (via Docker)[cite: 3]
- **Rate Limiter:** `express-rate-limit`[cite: 3]
- **Config Management:** `dotenv`[cite: 3]

## Prasyarat Sistem
- Node.js (v18+)[cite: 3]
- Docker Desktop (untuk menjalankan Redis)[cite: 3]
- Git[cite: 3]

## Panduan Instalasi Lokal

**Clone Repositori:**
```bash
git clone(https://github.com/NurulAnissa132/weather-api-wrapper.git)
cd weather-api-wrapper
```[cite: 3]

1. **Install Dependencies:**
```bash
npm install
```

2. **Jalankan Redis Container:**
```bash
docker run -d --name redis-weather -p 6379:6379 redis:alpine
```[cite: 4]

3. **Konfigurasi Environment Variables:**
Buat file `.env` di root folder dan sesuaikan kuncinya berdasarkan `.env.example`[cite: 4]:
```env
PORT=3000
WEATHER_API_KEY=your_visual_crossing_api_key_here
REDIS_URL=redis://localhost:6379
CACHE_TTL=43200
```[cite: 4]

4. **Jalankan Application Server:**
```bash
npm start
```[cite: 4]

## Dokumentasi Endpoint API

### 1. Health Check
- **URL:** `GET /`[cite: 4]
- **Response 200 OK:**
```json
{
  "message": "Weather API is running"
}

```[cite: 4]

### 2. Get Weather by City
- **URL:** `GET /weather/:city`[cite: 5]
- **Example:** `GET /weather/Jakarta`[cite: 5]
- **Headers Response:** `X-Cache: HIT` / `X-Cache: MISS`[cite: 5]
- **Response 200 OK:**
```json
{
  "city": "Jakarta",
  "temperature": 30.2,
  "condition": "Partly Cloudy",
  "humidity": 74.5,
  "windSpeed": 11.2
}
```[cite: 5]
- **Error Response 400 Bad Request:**
```json
{
  "error": true,
  "message": "Format nama kota tidak valid..."
}
```[cite: 5]
- **Error Response 404 Not Found:**
```json
{
  "error": true,
  "message": "Kota 'xyz' tidak ditemukan"
}
```[cite: 5]