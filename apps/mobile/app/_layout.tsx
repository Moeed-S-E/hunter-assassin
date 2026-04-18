import { useEffect, useState } from 'react';
import { Stack, useRouter, useSegments } from 'expo-router';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../utils/firebase';
import { useGameStore } from '../store/gameStore';
import '../utils/i18n'; // Initialize i18n

export default function RootLayout() {
  const [initializing, setInitializing] = useState(true);
  const { setSessionUser } = useGameStore();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    const subscriber = onAuthStateChanged(auth, (user) => {
      if (user) {
        // We don't have the full profile here yet, but we mark as authed
        // The Login.tsx handles the initial sync, this handles persistence
        setSessionUser({
          firebaseUID: user.uid,
          email: user.email || '',
          username: user.displayName || 'Operator',
          rank: 'Rookie',
          elo: 1000
        });
      } else {
        setSessionUser(null);
      }
      if (initializing) setInitializing(false);
    });
    return subscriber; 
  }, []);

  useEffect(() => {
    if (initializing) return;

    const inAuthGroup = segments[0] === '(auth)';
    const user = auth.currentUser;

    if (!user && !inAuthGroup && segments[0] !== '(offline)') {
      // Redirect to login if user is not authenticated and not in auth/offline group
      router.replace('/(auth)/login');
    } else if (user && inAuthGroup) {
      // Redirect to home if user is authenticated and trying to access auth group
      router.replace('/(online)/game/TEST');
    }
  }, [initializing, segments]);

  if (initializing) return null; // Or a splash screen

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="(auth)/login" />
    </Stack>
  );
}
