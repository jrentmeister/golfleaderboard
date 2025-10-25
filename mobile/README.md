# Golf Leaderboard Mobile App

Cross-platform mobile application (iOS + Android) for the Golf Leaderboard system, built with React Native and Expo.

## Features

- 📱 Cross-platform support (iOS & Android)
- 🔄 Real-time score updates via Socket.IO
- 💾 Offline support with data persistence
- 🎨 Native UI components matching the web design
- ⚡ Optimistic UI updates for instant feedback
- 🔌 Automatic reconnection handling

## Architecture

### Tech Stack

- **React Native + Expo**: Cross-platform mobile framework
- **TypeScript**: Type-safe development
- **React Navigation**: Native navigation patterns
- **React Query**: Data fetching, caching, and synchronization
- **Socket.IO Client**: Real-time event updates
- **AsyncStorage**: Offline data persistence
- **Shared Schema**: Type-safe API contract with backend

### Project Structure

```
mobile/
├── src/
│   ├── api/           # API client and socket.io setup
│   ├── hooks/         # Custom React hooks for data fetching
│   ├── lib/           # Query client and utility configurations
│   ├── screens/       # Screen components
│   ├── components/    # Reusable UI components
│   └── types/         # TypeScript type definitions
├── App.tsx            # Main app entry point
└── package.json       # Dependencies and scripts
```

## Getting Started

### Prerequisites

- Node.js 20+
- pnpm package manager
- iOS Simulator (Mac only) or Android Emulator
- Expo Go app (for physical device testing)

### Installation

From the workspace root:

```bash
# Install dependencies
pnpm install

# Navigate to mobile directory
cd mobile
```

### Running the App

```bash
# Start Expo dev server
pnpm start

# Run on iOS simulator
pnpm ios

# Run on Android emulator
pnpm android

# Run in web browser (for testing)
pnpm web
```

### Environment Configuration

Create a `.env` file in the mobile directory:

```env
EXPO_PUBLIC_API_URL=http://localhost:5000
```

For physical device testing, replace `localhost` with your computer's IP address:

```env
EXPO_PUBLIC_API_URL=http://192.168.1.XXX:5000
```

## API Integration

The mobile app connects to the backend Express API and uses the shared TypeScript schema for type safety.

### REST Endpoints Used

- `GET /api/events` - Fetch all events
- `GET /api/events/active` - Get current active event
- `GET /api/events/:id` - Get specific event details
- `GET /api/events/:eventId/teams` - Get teams for an event
- `POST /api/teams` - Create a new team
- `PATCH /api/teams/:id/score` - Update team score

### WebSocket Events

- `join-event` (emit) - Subscribe to event updates
- `team-added` (listen) - Real-time team additions
- `score-updated` (listen) - Real-time score updates

## Key Features Implemented

### 1. Real-time Updates

The app uses Socket.IO to receive live updates when:
- New teams are added to an event
- Team scores are updated

Updates are automatically merged into the React Query cache without requiring manual refetch.

### 2. Offline Support

- Data is cached using AsyncStorage
- Leaderboards remain viewable offline
- Automatic reconciliation when connection returns
- Optimistic UI updates for instant feedback

### 3. Navigation

- **Event List**: Browse all golf events
- **Leaderboard**: View real-time standings for an event
- **Score Entry**: Update team scores (modal presentation)

### 4. UI/UX

- Pull-to-refresh on all list screens
- Loading states and error handling
- Visual indicators for leading teams
- Score display relative to par (E, +2, -3, etc.)

## Development

### Adding New Screens

1. Create screen component in `src/screens/`
2. Add route to `RootStackParamList` in `src/types/navigation.ts`
3. Register screen in `App.tsx` navigation stack

### Adding New API Endpoints

1. Add method to `ApiClient` class in `src/api/client.ts`
2. Create custom hook in `src/hooks/`
3. Use hook in screen components

### Styling Guidelines

The app follows the design tokens from the web app:

- **Primary Color**: `#10b981` (green)
- **Background**: `#f9fafb`
- **Text Primary**: `#111827`
- **Text Secondary**: `#6b7280`
- **Border**: `#e5e7eb`

## Testing

### Manual Testing Checklist

- [ ] App launches without errors
- [ ] Event list loads and displays correctly
- [ ] Tapping event navigates to leaderboard
- [ ] Leaderboard shows teams sorted by score
- [ ] Score entry modal opens and updates work
- [ ] Real-time updates appear without refresh
- [ ] Pull-to-refresh works on all screens
- [ ] Offline mode displays cached data
- [ ] App reconnects after network interruption

### Testing on Physical Devices

1. Install Expo Go from App Store/Play Store
2. Start dev server with `pnpm start`
3. Scan QR code with Expo Go app
4. Ensure backend API is accessible from device network

## Build and Release

### EAS Build Setup

```bash
# Install EAS CLI
npm install -g eas-cli

# Login to Expo account
eas login

# Configure build
eas build:configure
```

### Environment Variables for Production

Update `app.config.ts` to externalize API URLs:

```typescript
export default {
  extra: {
    apiUrl: process.env.EXPO_PUBLIC_API_URL,
  },
};
```

### Build Commands

```bash
# Build for iOS
eas build --platform ios

# Build for Android
eas build --platform android

# Build for both platforms
eas build --platform all
```

## Outstanding Items

### To Be Implemented

1. **Authentication**: Score entry currently has no auth
2. **Offline Score Entry**: Submit scores offline, sync when online
3. **Event Creation**: Mobile UI for creating events
4. **Push Notifications**: Alert users of score changes
5. **Accessibility**: Full TalkBack/VoiceOver support
6. **Testing**: Unit tests, integration tests, E2E tests

### Questions to Resolve

- [ ] Should authentication be required for score updates?
- [ ] Should offline score submissions be supported?
- [ ] Should event creation be available on mobile?
- [ ] Confirm final branding assets and colors

## Troubleshooting

### Common Issues

**"Unable to connect to API"**
- Ensure backend server is running
- Check API URL in `.env` file
- For physical devices, use computer's IP instead of localhost

**"Module not found" errors**
- Run `pnpm install` from workspace root
- Clear Metro bundler cache: `pnpm start --clear`

**Socket connection fails**
- Verify firewall allows connections
- Check socket.io versions match between client and server
- Ensure backend CORS allows your origin

## Resources

- [Expo Documentation](https://docs.expo.dev/)
- [React Navigation](https://reactnavigation.org/)
- [React Query](https://tanstack.com/query/latest)
- [Socket.IO Client](https://socket.io/docs/v4/client-api/)

## Contributing

Follow the BMad method for mobile development:
1. Review handoff documentation in mobile-developer agent
2. Implement features with platform-specific considerations
3. Test on both iOS and Android
4. Ensure offline support works correctly
5. Verify real-time updates function properly
