# ============================================
# Script de comandos curl para probar la API (PowerShell)
# ============================================

$BASE_URL = "http://localhost:3000"
$TOKEN = ""

Write-Host "============================================" -ForegroundColor Cyan
Write-Host "API REST - JWT Authentication - Comandos curl" -ForegroundColor Cyan
Write-Host "============================================" -ForegroundColor Cyan
Write-Host ""

# Función para hacer login y guardar el token
function Login {
    param(
        [string]$username,
        [string]$password,
        [string]$role
    )
    
    Write-Host "🔐 Login como $role ($username)..." -ForegroundColor Yellow
    Write-Host ""
    
    $body = @{
        username = $username
        password = $password
    } | ConvertTo-Json
    
    try {
        $response = Invoke-RestMethod -Uri "$BASE_URL/auth/login" `
            -Method POST `
            -ContentType "application/json" `
            -Body $body
        
        $response | ConvertTo-Json -Depth 10
        Write-Host ""
        
        if ($response.success -and $response.data.token) {
            $script:TOKEN = $response.data.token
            Write-Host "✅ Token guardado: $($TOKEN.Substring(0, [Math]::Min(50, $TOKEN.Length)))..." -ForegroundColor Green
            Write-Host ""
            return $true
        } else {
            Write-Host "⚠️  No se pudo extraer el token" -ForegroundColor Red
            Write-Host ""
            return $false
        }
    } catch {
        Write-Host "❌ Error: $_" -ForegroundColor Red
        Write-Host ""
        return $false
    }
}

# Función para hacer una petición autenticada
function AuthenticatedRequest {
    param(
        [string]$method,
        [string]$endpoint,
        [string]$description
    )
    
    if ([string]::IsNullOrEmpty($TOKEN)) {
        Write-Host "❌ Error: No hay token. Haz login primero." -ForegroundColor Red
        Write-Host ""
        return
    }
    
    Write-Host "📡 $description" -ForegroundColor Yellow
    Write-Host ""
    
    try {
        $headers = @{
            "Authorization" = "Bearer $TOKEN"
            "Content-Type" = "application/json"
        }
        
        $response = Invoke-RestMethod -Uri "$BASE_URL$endpoint" `
            -Method $method `
            -Headers $headers
        
        $response | ConvertTo-Json -Depth 10
        Write-Host ""
    } catch {
        Write-Host "❌ Error: $_" -ForegroundColor Red
        if ($_.Exception.Response) {
            $reader = New-Object System.IO.StreamReader($_.Exception.Response.GetResponseStream())
            $responseBody = $reader.ReadToEnd()
            Write-Host "Respuesta: $responseBody" -ForegroundColor Red
        }
        Write-Host ""
    }
}

# ============================================
# EJEMPLOS DE USO
# ============================================

Write-Host "1️⃣  HEALTH CHECK" -ForegroundColor Cyan
Write-Host "-----------------" -ForegroundColor Cyan
try {
    $health = Invoke-RestMethod -Uri "$BASE_URL/health" -Method GET
    $health | ConvertTo-Json -Depth 10
} catch {
    Write-Host "❌ Error: $_" -ForegroundColor Red
}
Write-Host ""
Write-Host ""

Write-Host "2️⃣  LOGIN" -ForegroundColor Cyan
Write-Host "---------" -ForegroundColor Cyan
Login -username "admin" -password "admin123" -role "ADMIN"
Write-Host ""

Write-Host "3️⃣  OBTENER PERFIL" -ForegroundColor Cyan
Write-Host "------------------" -ForegroundColor Cyan
AuthenticatedRequest -method "GET" -endpoint "/auth/profile" -description "Obtener perfil del usuario autenticado"
Write-Host ""

Write-Host "4️⃣  PROBAR ENDPOINT ADMIN ONLY" -ForegroundColor Cyan
Write-Host "-------------------------------" -ForegroundColor Cyan
AuthenticatedRequest -method "GET" -endpoint "/auth/admin-only" -description "Acceso solo para ADMIN"
Write-Host ""

Write-Host "5️⃣  LOGOUT" -ForegroundColor Cyan
Write-Host "----------" -ForegroundColor Cyan
AuthenticatedRequest -method "POST" -endpoint "/auth/logout" -description "Cerrar sesión"
Write-Host ""

Write-Host "============================================" -ForegroundColor Cyan
Write-Host "✅ Pruebas completadas" -ForegroundColor Green
Write-Host "============================================" -ForegroundColor Cyan
