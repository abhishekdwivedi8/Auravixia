#!/bin/bash

echo "========================================"
echo "Auravixia Therapy 2 - Development Server"
echo "========================================"
echo ""

# Kill any process using port 8081
echo "Checking for processes on port 8081..."
lsof -ti:8081 | xargs kill -9 2>/dev/null || true

echo ""
echo "Starting development server on http://localhost:8081"
echo ""
echo "Press Ctrl+C to stop the server"
echo "========================================"
echo ""

npm run dev
