# Testing URLs for Golf Leaderboard

## 🌐 Your Testing URLs

### Backend API
```
http://localhost:5000          # For local browser testing
http://10.0.0.230:5000         # For mobile devices on same network
```

### Web Application
```
http://localhost:5000          # Main web interface
```

### Mobile API Configuration
```
iOS Simulator:     http://localhost:5000
Android Emulator:  http://10.0.0.230:5000
Physical Device:   http://10.0.0.230:5000
```

---

## 📱 Testing Setup

### Option 1: iOS Simulator (Mac only)

1. **Start backend**:
   ```bash
   pnpm dev
   ```

2. **Open new terminal and start mobile**:
   ```bash
   cd mobile
   pnpm ios
   ```

3. **URLs used**:
   - Backend: `http://localhost:5000`
   - Mobile connects to: `http://localhost:5000` (iOS simulator can use localhost)

### Option 2: Android Emulator

1. **Start backend**:
   ```bash
   pnpm dev
   ```

2. **Update mobile/.env**:
   ```env
   EXPO_PUBLIC_API_URL=http://10.0.0.230:5000
   ```

3. **Open new terminal and start mobile**:
   ```bash
   cd mobile
   pnpm android
   ```

4. **URLs used**:
   - Backend: `http://localhost:5000`
   - Mobile connects to: `http://10.0.0.230:5000`

### Option 3: Physical Device (iPhone/Android)

1. **Ensure your phone is on the same WiFi network as your computer**

2. **Start backend**:
   ```bash
   pnpm dev
   ```

3. **Mobile app is already configured**:
   - The `.env` file is set to: `http://10.0.0.230:5000`

4. **Start Expo dev server**:
   ```bash
   cd mobile
   pnpm start
   ```

5. **On your phone**:
   - Install **Expo Go** from App Store or Play Store
   - Scan the QR code shown in terminal
   - App will connect to: `http://10.0.0.230:5000`

---

## 🧪 API Endpoints for Testing

### Events
```bash
# Get all events
curl http://10.0.0.230:5000/api/events

# Get active event
curl http://10.0.0.230:5000/api/events/active

# Create event
curl -X POST http://10.0.0.230:5000/api/events \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Tournament",
    "courseName": "Pine Valley",
    "date": "2025-10-26",
    "par": 72
  }'
```

### Teams
```bash
# Get teams for event (replace EVENT_ID)
curl http://10.0.0.230:5000/api/events/EVENT_ID/teams

# Create team
curl -X POST http://10.0.0.230:5000/api/teams \
  -H "Content-Type: application/json" \
  -d '{
    "eventId": "EVENT_ID",
    "name": "Team Alpha",
    "playerNames": ["John Doe", "Jane Smith"],
    "currentScore": 72
  }'

# Update score (replace TEAM_ID)
curl -X PATCH http://10.0.0.230:5000/api/teams/TEAM_ID/score \
  -H "Content-Type: application/json" \
  -d '{"score": 75}'
```

---

## 🔄 Real-time Testing

### Test WebSocket Connection

1. **Open web app** in browser:
   ```
   http://localhost:5000
   ```

2. **Open mobile app** on device/simulator

3. **In web app**: Create a team or update a score

4. **In mobile app**: Watch the leaderboard update automatically! ✨

5. **In mobile app**: Update a score

6. **In web app**: Watch it update in real-time! 🎉

---

## 🐛 Troubleshooting

### Cannot connect to API from mobile

**Check 1: Is backend running?**
```bash
curl http://10.0.0.230:5000/api/events
```

If this works, backend is accessible.

**Check 2: Is mobile using correct URL?**
```bash
cat mobile/.env
```

Should show: `EXPO_PUBLIC_API_URL=http://10.0.0.230:5000`

**Check 3: Firewall blocking?**
- On Mac: System Settings → Network → Firewall → Allow incoming connections
- Temporarily disable firewall to test

**Check 4: Same network?**
- Ensure phone/device is on same WiFi as computer
- Check phone's WiFi settings

### iOS Simulator Connection Issues

iOS simulator can use `localhost`, but if having issues:

1. Edit `mobile/.env`:
   ```env
   EXPO_PUBLIC_API_URL=http://localhost:5000
   ```

2. Restart Expo:
   ```bash
   pnpm start --clear
   ```

### Metro Bundler Errors

```bash
cd mobile
pnpm start --clear
```

### Port 5000 Already in Use

If backend won't start on port 5000:

1. Change port in backend
2. Update mobile `.env`:
   ```env
   EXPO_PUBLIC_API_URL=http://10.0.0.230:3000
   ```

---

## 📊 Test Data Setup

### Quick Test Data Script

Save this as `test-data.sh`:

```bash
#!/bin/bash
API_URL="http://10.0.0.230:5000"

# Create event
EVENT_RESPONSE=$(curl -s -X POST $API_URL/api/events \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Spring Tournament 2025",
    "courseName": "Pebble Beach",
    "date": "2025-10-26",
    "par": 72
  }')

EVENT_ID=$(echo $EVENT_RESPONSE | grep -o '"id":"[^"]*' | sed 's/"id":"//')

echo "Created event: $EVENT_ID"

# Create teams
curl -s -X POST $API_URL/api/teams \
  -H "Content-Type: application/json" \
  -d "{
    \"eventId\": \"$EVENT_ID\",
    \"name\": \"Team Eagle\",
    \"playerNames\": [\"Tiger Woods\", \"Phil Mickelson\"],
    \"currentScore\": 68
  }"

curl -s -X POST $API_URL/api/teams \
  -H "Content-Type: application/json" \
  -d "{
    \"eventId\": \"$EVENT_ID\",
    \"name\": \"Team Birdie\",
    \"playerNames\": [\"Rory McIlroy\", \"Jordan Spieth\"],
    \"currentScore\": 71
  }"

curl -s -X POST $API_URL/api/teams \
  -H "Content-Type: application/json" \
  -d "{
    \"eventId\": \"$EVENT_ID\",
    \"name\": \"Team Par\",
    \"playerNames\": [\"Brooks Koepka\", \"Dustin Johnson\"],
    \"currentScore\": 72
  }"

echo "Created 3 teams"
echo "Open mobile app to see the leaderboard!"
```

Run it:
```bash
chmod +x test-data.sh
./test-data.sh
```

---

## ✅ Testing Checklist

- [ ] Backend starts on `http://localhost:5000`
- [ ] Can access API via `http://10.0.0.230:5000/api/events`
- [ ] Mobile app launches without errors
- [ ] Events list displays
- [ ] Tap event navigates to leaderboard
- [ ] Leaderboard shows teams sorted by score
- [ ] Can update score via mobile app
- [ ] Real-time updates work (test with web + mobile)
- [ ] Pull-to-refresh works
- [ ] Offline mode shows cached data
- [ ] App reconnects after network interruption

---

## 🔗 Quick Links

- **Web App**: http://localhost:5000
- **API Docs**: http://localhost:5000/api
- **Mobile Config**: [mobile/.env](mobile/.env)
- **Server Code**: [server/routes.ts](server/routes.ts)

---

## 📝 Notes

- **Your IP Address**: `10.0.0.230`
- **Backend Port**: `5000`
- **Network**: Make sure all devices are on the same WiFi
- **Firewall**: May need to allow incoming connections on port 5000

Happy Testing! 🏌️‍♂️📱
