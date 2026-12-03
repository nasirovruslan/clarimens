# CLARIMENS — PROJECT PROGRESS

## 1. Layihə haqqında

- Layihənin adı: CLARIMENS
- Sloqan: Knowledge Made Clear
- İstiqamət: Knowledge Platform
- Başlanğıc tarixi: 03.12.2026
- Son yenilənmə: 04.12.2026
- Cari mərhələ: GÜN 3 — ADDIM 1.6
- Layihənin bitirilmə hədəfi: 07.12.2026
- Diplom müdafiəsinə hazırlıq: 08–09.12.2026
- Rəsmi təhvil tarixi: 10.12.2026

## 2. Layihənin ideyası

CLARIMENS mürəkkəb məlumatları sadə və anlaşılan formada təqdim edən, insanların biliklərini paylaşmasına və bir-birindən öyrənməsinə imkan yaradan bilik platformasıdır.

SIMPLIFY və KNOWHUB ideyalarının birləşməsidir.

Planlaşdırılan funksionallıqlar:

- Ana səhifə
- Mövzu kitabxanası
- Kateqoriyalar
- Bilik məqalələri
- Sadə izahlar
- Nümunələr və müqayisələr
- Axtarış
- Bilik testləri
- İstifadəçi qeydiyyatı
- Sistemə giriş
- İstifadəçi profili
- Sual-cavab sistemi
- Müzakirələr
- Cavabların qiymətləndirilməsi
- İstifadəçi reputasiyası
- Mövzu təklifləri
- Admin Dashboard
- İstifadəçilərin və məzmunun idarə edilməsi

AI funksiyası diplom layihəsinin ilkin versiyasına daxil edilməyəcək. Sonradan əlavə edilə bilər.

## 3. Müəllimin diplom işi üçün tələbləri

### Məcburi frontend texnologiyaları

- React
- TypeScript
- Tailwind CSS
- Redux Toolkit
- Redux Toolkit Query (RTK Query)
- React Router

### İstifadəsinə icazə verilən UI kitabxanaları

- shadcn/ui
- Material UI (MUI)
- Ant Design
- DaisyUI

Komponent kitabxanasının seçimi sərbəstdir.

### Məcburi funksionallıqlar

- Real Login və Register
- Adi istifadəçi və admin rolları
- Admin Dashboard
- İstifadəçilərin və məlumatların idarə edilməsi
- React Router vasitəsilə naviqasiya
- Redux Toolkit vasitəsilə state management
- RTK Query vasitəsilə API inteqrasiyası
- Məlumatların əldə edilməsi, əlavə edilməsi, yenilənməsi və silinməsi

### Backend tələbləri

- Backend texnologiyasının seçimi sərbəstdir.
- Login və Register backend səviyyəsində işləməlidir.
- İstifadəçi rolları backend tərəfindən yoxlanılmalıdır.
- Admin səlahiyyətləri backend səviyyəsində qorunmalıdır.
- API endpoint-ləri düzgün qurulmalıdır.
- Məlumatlar verilənlər bazasında saxlanılmalıdır.
- Şifrələr hash edilərək saxlanılmalıdır.
- Frontend və backend düzgün inteqrasiya edilməlidir.

### Deploy tələbləri

- Frontend: Vercel
- Backend: Render
- Production API URL
- Environment Variables
- Production database bağlantısı
- Düzgün CORS konfiqurasiyası
- Deploy edilmiş versiyada bütün əsas funksiyaların işləməsi

### Təhlükəsizlik tələbləri

- Məxfi məlumatlar kodun daxilində yazılmamalıdır.
- Database şifrələri GitHub-a yüklənməməlidir.
- JWT Secret yalnız backend-də saxlanılmalıdır.
- API açarları qorunmalıdır.
- .env faylları GitHub-a göndərilməməlidir.
- Frontend environment variables brauzerdə görünə bilər.
- Admin səlahiyyətləri yalnız frontend yoxlamasına əsaslanmamalıdır.

### Əlavə tələblər

- Layihə yalnız statik dizayndan ibarət olmamalıdır.
- Real funksionallıqlar işləməlidir.
- Kod strukturu səliqəli olmalıdır.
- Frontend və backend internetdə əlçatan olmalıdır.
- Tələbə istifadə etdiyi texnologiyaları və deploy konfiqurasiyalarını başa düşməlidir.

### Təhvil veriləcək materiallar

1. GitHub repository linki.
2. Frontend Vercel linki.
3. Backend Render linki.
4. Admin hesabının giriş məlumatları — müəllimə təhlükəsiz şəkildə təqdim edilməlidir.
5. Layihənin qısa təsviri və əsas funksionallıqları.

## 4. Layihənin texnologiyaları

### Frontend

- React
- TypeScript
- Vite
- Tailwind CSS
- Redux Toolkit
- RTK Query
- React Router
- Motion
- Lucide React

### Backend

- Node.js
- Express.js
- PostgreSQL
- pg
- bcrypt
- jsonwebtoken
- dotenv
- cors

### Development environment

- Windows
- Visual Studio Code
- PowerShell
- Git
- GitHub
- pgAdmin 4
- PostgreSQL 18

## 5. Layihənin lokal ünvanı

Əsas qovluq:

D:\Diplom isi_03.12.2026\clarimens

Frontend:

D:\Diplom isi_03.12.2026\clarimens\frontend

Backend:

D:\Diplom isi_03.12.2026\clarimens\backend

## 6. Tamamlanmış frontend işləri

- [x] React + TypeScript + Vite layihəsi yaradılıb.
- [x] Tailwind CSS quraşdırılıb.
- [x] Motion quraşdırılıb.
- [x] Lucide React quraşdırılıb.
- [x] Navbar komponenti yaradılıb.
- [x] Ana səhifənin ilkin dizaynı hazırlanıb.
- [x] Naviqasiya və hover effektləri hazırlanıb.
- [x] React Router konfiqurasiya edilib.
- [x] Redux Toolkit quraşdırılıb.
- [x] React Redux quraşdırılıb.
- [x] Redux Provider main.tsx faylına əlavə edilib.
- [x] store.ts yaradılıb.
- [x] api.ts yaradılıb.
- [x] RTK Query-nin ilkin konfiqurasiyası hazırlanıb.
- [x] Frontend build testi uğurla tamamlanıb.
- [ ] Real API endpoint-ləri RTK Query-yə əlavə edilməlidir.
- [ ] Frontend və backend inteqrasiyası yoxlanılmalıdır.

### Yaradılmış səhifələr

- Home.tsx
- Explore.tsx
- Categories.tsx
- Community.tsx
- Login.tsx
- Register.tsx
- Profile.tsx
- Admin.tsx

Home səhifəsinin ilkin dizaynı hazırlanıb. Digər səhifələrin əsas funksionallıqları hələ tamamlanmayıb.

### Frontend build nəticəsi

npm run build uğurla işləyib.

JavaScript bundle ölçüsünün 500 kB-dan böyük olması barədə xəbərdarlıq çıxıb. Bu, build xətası deyil. Optimallaşdırma sonradan nəzərdən keçiriləcək.

## 7. Tamamlanmış backend işləri

- [x] backend qovluğu yaradılıb.
- [x] npm init -y icra edilib.
- [x] Express quraşdırılıb.
- [x] cors quraşdırılıb.
- [x] dotenv quraşdırılıb.
- [x] pg quraşdırılıb.
- [x] bcrypt quraşdırılıb və hash testi uğurlu olub.
- [x] jsonwebtoken quraşdırılıb.
- [x] index.js yaradılıb.
- [x] Express server konfiqurasiya edilib.
- [x] CORS-un ilkin konfiqurasiyası hazırlanıb.
- [x] JSON middleware əlavə edilib.
- [x] Əsas backend endpoint-i yoxlanılıb.
- [x] API health endpoint-i yoxlanılıb.
- [x] db.js yaradılıb.
- [x] .env yaradılıb.
- [x] Backend .gitignore yaradılıb.
- [ ] Real qeydiyyat endpoint-i hazırlanmalıdır.
- [ ] Real login endpoint-i hazırlanmalıdır.
- [ ] JWT autentifikasiya sistemi hazırlanmalıdır.
- [ ] Admin authorization middleware hazırlanmalıdır.

Backend portu: 5000

Frontend portu: 5173

Yoxlanılmış backend ünvanları:

- http://localhost:5000/
- http://localhost:5000/api/health

## 8. PostgreSQL vəziyyəti

- [x] PostgreSQL 18 quraşdırılıb.
- [x] pgAdmin 4 quraşdırılıb.
- [x] PostgreSQL Windows xidməti yoxlanılıb.
- [x] clarimens məlumat bazası yaradılıb.
- [x] clarimens_app istifadəçisi yaradılıb.
- [x] Məhdud database səlahiyyətləri verilib.
- [x] Cədvəl və sequence səlahiyyətləri konfiqurasiya edilib.
- [x] Backend və PostgreSQL bağlantısı yoxlanılıb.
- [x] SELECT NOW() testi uğurlu olub.
- [x] users cədvəli yaradılıb.
- [x] SELECT * FROM users sorğusu uğurlu olub.
- [x] CRUD səlahiyyətləri yoxlanılıb.
- [ ] Faktiki CRUD əməliyyatları test edilməlidir.
- [ ] Database schema SQL faylında saxlanılmalıdır.

Database adı: clarimens

Database istifadəçisi: clarimens_app

Database portu: 5432

Database şifrəsi təhlükəsizlik səbəbindən bu faylda göstərilmir.

### users cədvəlinin strukturu

- id — SERIAL PRIMARY KEY
- name — VARCHAR(100), NOT NULL
- email — VARCHAR(255), UNIQUE, NOT NULL
- password_hash — VARCHAR(255), NOT NULL
- role — VARCHAR(20), DEFAULT user
- created_at — TIMESTAMPTZ, DEFAULT NOW()
- updated_at — TIMESTAMPTZ, DEFAULT NOW()

Role üçün user və admin dəyərlərinə icazə verilir.

Son yoxlamada users cədvəli boş idi.

updated_at sahəsinin avtomatik yenilənməsi hələ hazırlanmayıb.

### Təsdiqlənmiş database səlahiyyətləri

- INSERT
- SELECT
- UPDATE
- DELETE

## 9. Git və GitHub vəziyyəti

- [x] Əsas clarimens qovluğunda git init icra edilib.
- [x] Lokal Git repository yaradılıb.
- [x] Frontend daxilində ayrıca Git repository olmadığı yoxlanılıb.
- [x] Backend daxilində ayrıca Git repository olmadığı yoxlanılıb.
- [x] Əsas .gitignore yaradılıb.
- [x] Backend .gitignore yoxlanılıb.
- [x] Frontend .gitignore yoxlanılıb.
- [x] git check-ignore vasitəsilə qorunma qaydaları yoxlanılıb.
- [x] git status vasitəsilə faylların siyahısı yoxlanılıb.
- [x] CLARIMENS_PROGRESS.md faylı yaradılıb.
- [ ] Kodlarda məxfi məlumatların olub-olmadığı yoxlanılmalıdır.
- [ ] git add icra edilməlidir.
- [ ] İlk commit yaradılmalıdır.
- [ ] GitHub repository yaradılmalıdır.
- [ ] Remote origin əlavə edilməlidir.
- [ ] GitHub-a push edilməlidir.
- [ ] GitHub linki bu fayla əlavə edilməlidir.

GitHub repository adı: clarimens (planlaşdırılır).

### GitHub-a yüklənməməli fayllar

- .env
- Məxfi environment variables
- Database şifrələri
- JWT Secret
- node_modules
- dist
- Database backup faylları

PostgreSQL məlumat bazasının özü GitHub-a avtomatik yüklənmir.

## 10. Qarşıdakı əsas işlər

- [ ] GitHub repository yaradılması
- [ ] Database schema faylının hazırlanması
- [ ] backend/routes qovluğunun yaradılması
- [ ] auth.js faylının yaradılması
- [ ] Register API
- [ ] Login API
- [ ] JWT autentifikasiya
- [ ] İstifadəçi rolları
- [ ] Protected routes
- [ ] Admin middleware
- [ ] Register frontend
- [ ] Login frontend
- [ ] Logout
- [ ] İstifadəçi profili
- [ ] Məqalələr
- [ ] Kateqoriyalar
- [ ] Axtarış
- [ ] Sual-cavab sistemi
- [ ] Müzakirələr
- [ ] Bilik testləri
- [ ] Admin Dashboard
- [ ] İstifadəçilərin idarə edilməsi
- [ ] Məzmunun idarə edilməsi
- [ ] RTK Query ilə real CRUD inteqrasiyası
- [ ] Responsive dizaynın yoxlanılması
- [ ] Təhlükəsizlik testləri
- [ ] Production database
- [ ] Render backend deploy
- [ ] Vercel frontend deploy
- [ ] Production API və CORS
- [ ] Deploy edilmiş layihənin yekun testləri
- [ ] Diplom təqdimatına hazırlıq

Əlavə platforma funksiyalarının həcmi vaxt imkanına uyğun müəyyənləşdiriləcək. Müəllimin məcburi tələbləri prioritetdir.

## 11. Vaxt planı

- 04.12.2026 — GitHub, Register, Login və rollar
- 05.12.2026 — Əsas platforma funksionallıqları
- 06.12.2026 — Admin Dashboard və inteqrasiya
- 07.12.2026 — Deploy və yekun testlər
- 08.12.2026 — Kodların öyrənilməsi
- 09.12.2026 — Diplom müdafiəsinə hazırlıq
- 10.12.2026 — Rəsmi təhvil

Bu tarixlər hədəf planıdır və texniki problemlərə uyğun yenilənə bilər.

## 12. Layihənin işə salınması

### Frontend terminalı

cd "D:\Diplom isi_03.12.2026\clarimens\frontend"

npm run dev

### Backend terminalı

cd "D:\Diplom isi_03.12.2026\clarimens\backend"

node index.js

Frontend və backend ayrı terminallarda işlədilməlidir.

PostgreSQL xidmətinin aktiv olması lazımdır.

## 13. Qarşılaşdığımız xətalar

### npm ENOENT

Səbəb: npm run dev əmri package.json olmayan əsas qovluqda icra edilmişdi.

Həll: frontend qovluğuna keçərək npm run dev icra edildi.

### Database səlahiyyətlərinin yoxlanılması zamanı SyntaxError

Səbəb: PowerShell və JavaScript dırnaq işarələrinin düzgün istifadə edilməməsi.

Həll: Sadələşdirilmiş SQL yoxlama əmri icra edildi və dörd CRUD səlahiyyəti təsdiqləndi.

### git status — not a git repository

Səbəb: Git repository hələ yaradılmamışdı.

Həll: clarimens əsas qovluğunda git init icra edildi.

### New-Item — already exists

Səbəb: .gitignore faylı ikinci dəfə yaradılmağa çalışılmışdı.

Həll: Mövcud fayl açıldı və lazımi qaydalar əlavə edildi.

## 14. ChatGPT ilə iş prinsipi

- Azərbaycan dilində izah.
- Addım-addım işləmək.
- Tam və kopyalana bilən kodlar təqdim etmək.
- Hansı faylın dəyişdiriləcəyini dəqiq göstərmək.
- Hansı terminaldan istifadə ediləcəyini bildirmək.
- Yeni terminal lazım olub-olmadığını bildirmək.
- Ctrl + C lazım olub-olmadığını bildirmək.
- Hər mərhələni test etdikdən sonra növbəti mərhələyə keçmək.
- Yoxlanılmamış işi tamamlanmış hesab etməmək.
- Əvvəlki işləri lazımsız yerə təkrarlamamaq.
- Müəllimin bütün tələblərini nəzərə almaq.
- Məxfi məlumatları GitHub-a göndərməmək.
- Hər iş gününün sonunda bu faylı yeniləmək.
- Diplom müdafiəsi üçün kodların iş prinsipini izah etmək.

## 15. SON QALDIĞIMIZ ADDIM

Tarix: 04.12.2026

Mərhələ: GÜN 3 — ADDIM 1.6.1

Hazırda GitHub-a hazırlıq mərhələsindəyik.

Lokal Git repository yaradılıb və .gitignore qaydaları yoxlanılıb.

Növbəti addımlar:

1. CLARIMENS_PROGRESS.md faylını yadda saxlamaq.
2. Kodlarda məxfi məlumatların olmadığını yoxlamaq.
3. Git-ə əlavə ediləcək faylları yoxlamaq.
4. İlk commit yaratmaq.
5. GitHub repository yaratmaq.
6. Layihəni GitHub-a göndərmək.
7. backend/routes qovluğunu yaratmaq.
8. auth.js faylını yaratmaq.
9. Real Register sistemini hazırlamaq.

## 16. Yeni ChatGPT söhbətində davam etmək

ChatGPT-yə GitHub repository linkini göndər və aşağıdakı mətni yaz:

Bu bizim CLARIMENS diplom layihəmizdir. GitHub-dakı kodları və CLARIMENS_PROGRESS.md faylını yoxla. Müəllimin bütün diplom tələblərini nəzərə al. Əvvəlki işləri təkrarlamadan son qaldığımız mərhələdən davam edək. Hər addımı ətraflı izah et, tam kodları ver və hər mərhələni yoxladıqdan sonra növbəti mərhələyə keçək.

END OF PROGRESS

## GÜN 3 — GITHUB MƏRHƏLƏSİ TAMAMLANDI

Tarix: 04.12.2026

- Lokal Git repository yaradıldı.
- .gitignore konfiqurasiyası hazırlandı.
- .env, node_modules və dist fayllarının qorunması yoxlanıldı.
- İlk commit yaradıldı: 4215fbf.
- 37 fayl commit edildi.
- Əsas branch: main.
- Public GitHub repository yaradıldı.
- Remote origin bağlantısı quruldu.
- git push -u origin main uğurla tamamlandı.
- GitHub səhifəsində frontend, backend, .gitignore və CLARIMENS_PROGRESS.md vizual olaraq təsdiqləndi.

GitHub: https://github.com/nasirovruslan/clarimens

GITHUB MƏRHƏLƏSİ: 100% TAMAMLANDI.

NÖVBƏTİ ADDIM:
GÜN 3 — ADDIM 2.1
Backend routes qovluğunun yaradılması və real Register API sisteminin hazırlanması.

Login, JWT, admin authorization və deploy hələ tamamlanmayıb.