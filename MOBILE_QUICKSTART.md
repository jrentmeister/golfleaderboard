# Mobile App Quick Start Guide

## 🚀 Get Started in 3 Steps

### 1. Start the Backend

```bash
# From project root
pnpm dev
```

The backend API will start on `http://localhost:5000`

### 2. Start the Mobile App

```bash
# From project root
cd mobile
pnpm start
```

This will start the Expo dev server and show you a QR code.

### 3. Run on Device/Simulator

Choose one of the following options:

#### Option A: iOS Simulator (Mac only)
```bash
pnpm ios
```

#### Option B: Android Emulator
```bash
pnpm android
```

#### Option C: Physical Device
1. Install **Expo Go** from App Store or Play Store
2. Scan the QR code from the terminal
3. **Important**: Update `.env` file with your computer's IP:
   ```env
   EXPO_PUBLIC_API_URL=http://192.168.1.XXX:5000
   ```
   Replace `XXX` with your actual IP address

---

## 📱 What to Expect

Once the app launches, you'll see:

1. **Events List** - Shows all golf events
   - Active event is highlighted in green
   - Tap any event to view its leaderboard

2. **Leaderboard** - Real-time standings
   - Teams sorted by score (lowest first)
   - Leading team highlighted
   - Tap team to update score

3. **Score Entry** - Update team scores
   - Enter new score or use +/- buttons
   - Updates appear immediately
   - Changes broadcast to all clients in real-time

---

## 🧪 Test Real-time Features

1. Open the **mobile app** on one device
2. Open the **web app** at `http://localhost:5000` in browser
3. Update a score in either app
4. Watch the other app update automatically! ✨

---

## 🐛 Troubleshooting

### "Cannot connect to API"
- Ensure backend is running (`pnpm dev` from root)
- Check `.env` file has correct API URL
- For physical devices, use your computer's IP, not `localhost`

### "Module not found" errors
```bash
# From project root
pnpm install
```

### Metro bundler issues
```bash
cd mobile
pnpm start --clear
```

---

## 📖 More Information

- **Full Documentation**: See [mobile/README.md](mobile/README.md)
- **Implementation Details**: See [MOBILE_IMPLEMENTATION.md](MOBILE_IMPLEMENTATION.md)
- **Mobile Developer Agent**: See [.claude/commands/BMad/agents/mobile-developer.md](.claude/commands/BMad/agents/mobile-developer.md)

---

## ✅ Features Implemented

- ✅ Cross-platform (iOS + Android)
- ✅ Real-time score updates via WebSocket
- ✅ Offline data persistence
- ✅ Pull-to-refresh
- ✅ Optimistic UI updates
- ✅ Auto-reconnection
- ✅ Type-safe API integration

---

## 🎯 Next Steps

1. **Test the app** - Try all features
2. **Review outstanding questions** in MOBILE_IMPLEMENTATION.md
3. **Add authentication** if needed
4. **Implement push notifications** for score updates
5. **Set up testing** framework
6. **Configure EAS builds** for production

Happy coding! 🏌️‍♂️📱
