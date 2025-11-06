# 🚀 Start Development Server - Quick Guide

## ✅ Configuration Complete!

Your project is now configured to **ONLY** use port 8081 with no auto-browser opening.

---

## 🎯 How to Start the Server

### Method 1: Using npm (Simple)
```bash
npm run dev
```

### Method 2: Using Startup Script (Recommended - Auto-kills port)
```bash
# Windows
.\start-dev.bat

# Linux/Mac
chmod +x start-dev.sh
./start-dev.sh
```

---

## 🌐 Access Your Application

After starting the server, manually open your browser and go to:

```
http://localhost:8081/
```

**Note**: The browser will NOT automatically open. You must open it manually.

---

## 🛑 Stop the Server

Press `Ctrl + C` in the terminal where the server is running.

---

## 🔧 Configuration Summary

### What's Configured:

✅ **Fixed Port**: Always uses port 8081
✅ **Strict Mode**: Fails if port is already in use
✅ **No Auto-Open**: Browser doesn't automatically open
✅ **Localhost Only**: Not accessible from network
✅ **Single Instance**: Only one server can run at a time

### Files Modified:

1. **vite.config.ts**
   - Set port to 8081
   - Enabled strictPort mode
   - Disabled auto-open

2. **package.json**
   - Updated dev script with port flags

3. **start-dev.bat** (New)
   - Kills processes on port 8081 before starting

4. **start-dev.sh** (New)
   - Linux/Mac version of startup script

---

## 🐛 Troubleshooting

### Issue: "Port 8081 is already in use"

**Solution**: Use the startup script which automatically kills the port:
```bash
.\start-dev.bat
```

**Or manually kill the process**:
```bash
# Windows - Find process
netstat -ano | findstr :8081

# Windows - Kill process (replace PID with actual number)
taskkill /F /PID <PID>

# Linux/Mac
lsof -ti:8081 | xargs kill -9
```

### Issue: Server starts but can't access

**Check**:
1. Server is running (check terminal output)
2. Using correct URL: `http://localhost:8081/`
3. No firewall blocking localhost
4. Browser cache cleared (Ctrl+Shift+Delete)

### Issue: Want to change port

**Edit** `vite.config.ts`:
```typescript
server: {
  port: 8081, // Change this number
  // ...
}
```

---

## 📋 Expected Output

When you start the server, you should see:

```
========================================
Auravixia Therapy 2 - Development Server
========================================

Checking for processes on port 8081...

Starting development server on http://localhost:8081

Press Ctrl+C to stop the server
========================================

> vite_react_shadcn_ts@0.0.0 dev
> vite --port 8081 --host localhost --strictPort --open false

  VITE v5.4.19  ready in 1050 ms

  ➜  Local:   http://localhost:8081/
  ➜  press h + enter to show help
```

---

## ✅ Verification Checklist

After starting the server:

- [ ] Terminal shows "ready" message
- [ ] Shows port 8081 in output
- [ ] No browser automatically opens
- [ ] Can access http://localhost:8081/ manually
- [ ] Application loads correctly

---

## 🎉 Quick Commands

```bash
# Start server
npm run dev

# Or use startup script (kills port first)
.\start-dev.bat

# Stop server
Ctrl + C

# Access application
http://localhost:8081/
```

---

## 📝 Important Notes

1. **Manual Browser Opening**: You must manually open your browser and navigate to `http://localhost:8081/`

2. **Port Locked**: The server will FAIL if port 8081 is already in use (this is intentional)

3. **Localhost Only**: The application is only accessible from your machine, not from network

4. **Single Instance**: Only one development server can run at a time

5. **Startup Script**: Use `start-dev.bat` to automatically kill any existing process on port 8081

---

## 🔒 Security Features

- ✅ Localhost only (not accessible from network)
- ✅ Fixed port (no random assignments)
- ✅ Strict mode (fails if port in use)
- ✅ Manual control (no auto-opening)

---

**Your development server is now configured to use port 8081 exclusively!** 🎯

**Start it now**: `npm run dev` or `.\start-dev.bat`
**Access it at**: `http://localhost:8081/`
