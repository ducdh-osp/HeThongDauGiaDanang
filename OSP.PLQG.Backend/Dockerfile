FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src

COPY ["OSP.PLQG.Backend.sln", "./"]
COPY ["src/OSP.PLQG.Web/OSP.PLQG.Web.csproj", "src/OSP.PLQG.Web/"]
COPY ["src/OSP.PLQG.Theme.Primary/OSP.PLQG.Theme.Primary.csproj", "src/OSP.PLQG.Theme.Primary/"]

RUN dotnet restore "OSP.PLQG.Backend.sln"

COPY . .

WORKDIR "/src/src/OSP.PLQG.Web"
RUN dotnet publish "OSP.PLQG.Web.csproj" -c Release -o /app/publish

# 2. Dùng Runtime để chạy app cho nhẹ (chỉ lấy file chạy, không lấy source code)
FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS final
WORKDIR /app
COPY --from=build /app/publish .

EXPOSE 8080

ENTRYPOINT ["dotnet", "OSP.PLQG.Web.dll"]