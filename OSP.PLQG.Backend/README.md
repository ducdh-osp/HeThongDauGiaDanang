# OSP.PLQG.Backend

Dự án OrchardCore CMS cho hệ thống quản lý nội dung OSP.PLQG.

## Cấu trúc dự án

```
OSP.PLQG.Backend/
├── OSP.PLQG.Backend.sln          # Solution file
├── .gitignore                     # Git ignore file
└── src/
    ├── OSP.PLQG.Web/             # Ứng dụng web chính
    │   ├── Program.cs            # Entry point của ứng dụng
    │   ├── appsettings.json      # Cấu hình ứng dụng
    │   ├── NLog.config           # Cấu hình logging
    │   ├── gulpfile.js           # Build tasks
    │   ├── package.json          # Dependencies cho frontend
    │   └── wwwroot/              # Static files
    └── OSP.PLQG.Theme.Primary/   # Theme chính
        ├── Manifest.cs           # Theme manifest
        ├── Views/                # Liquid templates
        │   ├── Content-Alias-Delegation.liquid
        │   └── Widget-RelatedArticles.liquid
        ├── Recipes/              # OrchardCore recipes
        ├── gulpfile.js           # Theme build tasks
        ├── package.json          # Theme dependencies
        └── wwwroot/              # Theme assets
```

## Công nghệ sử dụng

- **OrchardCore CMS**: Framework CMS modular cho .NET
- **ASP.NET Core**: Web framework
- **Liquid Templates**: Template engine cho views
- **Lucene.NET**: Search engine cho tìm kiếm và phân trang
- **NLog**: Logging framework
- **Gulp**: Task runner cho build frontend

## Yêu cầu hệ thống

- .NET 8.0
- Node.js (cho build frontend assets)
- PostgreSQL hoặc SQLite (cho database)

## Hướng dẫn cài đặt và chạy

### 1. Clone repository

```bash
git clone <repository-url>
cd OSP.PLQG.Backend
```

### 2. Restore dependencies

```bash
# Restore .NET packages
dotnet restore

# Restore Node.js packages cho web app
cd src/OSP.PLQG.Web
npm install

# Restore Node.js packages cho theme
cd ../OSP.PLQG.Theme.Primary
npm install
```

### 4. Cấu hình database

Chỉnh sửa `src/OSP.PLQG.Web/appsettings.json`:

```json
{
  "ConnectionStrings": {
    "Default": "Server=(localdb)\\MSSQLLocalDB;Database=OSP_PLQG;Trusted_Connection=True;"
  }
}
```

### 5. Chạy ứng dụng

```bash
cd src/OSP.PLQG.Web
# Mở một terminal và run
dotnet run --project OSP.PLQG.Web.csproj
# Mở một terminal khác và run lệnh sau để watch sự thay đổi css
npm start
```

Ứng dụng sẽ chạy tại: `https://localhost:5001` hoặc `http://localhost:5000`

### 6. Setup ban đầu

1. Truy cập ứng dụng lần đầu
2. Chọn recipe phù hợp (Blog, CMS, etc.)
3. Tạo tài khoản admin
4. Cấu hình site settings

## Logs

Kiểm tra logs tại:
- Console output
- NLog configured locations
- OrchardCore Admin → Configuration → Logs
