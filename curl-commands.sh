#!/bin/bash

# ============================================
# Script de comandos curl para probar la API
# ============================================

BASE_URL="http://localhost:3000"

echo "============================================"
echo "API REST - JWT Authentication - Comandos curl"
echo "============================================"
echo ""

# Variables para almacenar el token
TOKEN=""

# Función para hacer login y guardar el token
login() {
    local username=$1
    local password=$2
    local role=$3
    
    echo "🔐 Login como $role ($username)..."
    echo ""
    
    RESPONSE=$(curl -s -X POST "$BASE_URL/auth/login" \
        -H "Content-Type: application/json" \
        -d "{\"username\":\"$username\",\"password\":\"$password\"}")
    
    echo "$RESPONSE" | python -m json.tool 2>/dev/null || echo "$RESPONSE"
    echo ""
    
    # Extraer el token (requiere jq o python)
    if command -v jq &> /dev/null; then
        TOKEN=$(echo "$RESPONSE" | jq -r '.data.token // empty')
    elif command -v python &> /dev/null; then
        TOKEN=$(echo "$RESPONSE" | python -c "import sys, json; print(json.load(sys.stdin).get('data', {}).get('token', ''))" 2>/dev/null)
    fi
    
    if [ -n "$TOKEN" ] && [ "$TOKEN" != "null" ]; then
        echo "✅ Token guardado: ${TOKEN:0:50}..."
        echo ""
    else
        echo "⚠️  No se pudo extraer el token automáticamente"
        echo "   Copia el token manualmente de la respuesta anterior"
        echo ""
    fi
}

# Función para hacer una petición autenticada
authenticated_request() {
    local method=$1
    local endpoint=$2
    local description=$3
    
    if [ -z "$TOKEN" ]; then
        echo "❌ Error: No hay token. Haz login primero."
        echo ""
        return 1
    fi
    
    echo "📡 $description"
    echo ""
    
    curl -s -X "$method" "$BASE_URL$endpoint" \
        -H "Authorization: Bearer $TOKEN" \
        -H "Content-Type: application/json" | python -m json.tool 2>/dev/null || \
    curl -s -X "$method" "$BASE_URL$endpoint" \
        -H "Authorization: Bearer $TOKEN" \
        -H "Content-Type: application/json"
    
    echo ""
    echo ""
}

# ============================================
# EJEMPLOS DE USO
# ============================================

echo "1️⃣  HEALTH CHECK"
echo "-----------------"
curl -s "$BASE_URL/health" | python -m json.tool 2>/dev/null || curl -s "$BASE_URL/health"
echo ""
echo ""

echo "2️⃣  LOGIN"
echo "---------"
login "admin" "admin123" "ADMIN"
echo ""

echo "3️⃣  OBTENER PERFIL"
echo "------------------"
authenticated_request "GET" "/auth/profile" "Obtener perfil del usuario autenticado"
echo ""

echo "4️⃣  PROBAR ENDPOINT ADMIN ONLY"
echo "-------------------------------"
authenticated_request "GET" "/auth/admin-only" "Acceso solo para ADMIN"
echo ""

echo "5️⃣  LOGOUT"
echo "----------"
authenticated_request "POST" "/auth/logout" "Cerrar sesión"
echo ""

echo "============================================"
echo "✅ Pruebas completadas"
echo "============================================"
