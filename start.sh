#!/bin/bash
cd "$(dirname "$0")"

echo "🚀 Starting AI Image Gallery..."
echo ""

trap 'kill $(jobs -p) 2>/dev/null' EXIT

echo "📦 Starting Backend (NestJS)..."
cd backend && npm run start:dev &
BACKEND_PID=$!

echo "📦 Starting Frontend (Vite)..."
cd ../frontend && npm run dev &
FRONTEND_PID=$!

echo ""
echo "✅ Services running:"
echo "   Backend:  http://localhost:3000"
echo "   Frontend: http://localhost:5173"
echo ""
echo "Press Ctrl+C to stop all services"

wait
