import { Manrope_500Medium } from '@expo-google-fonts/manrope/500Medium';
import { Manrope_600SemiBold } from '@expo-google-fonts/manrope/600SemiBold';
import { Manrope_700Bold } from '@expo-google-fonts/manrope/700Bold';
import { Manrope_800ExtraBold } from '@expo-google-fonts/manrope/800ExtraBold';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { AppProvider, useApp } from '@/state/AppState';
import { usePreferences } from '@/state/preferences';
import { applyScheme, brand, brandColors, colors } from '@/theme';

SplashScreen.preventAutoHideAsync().catch(() => {});

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    Manrope_500Medium,
    Manrope_600SemiBold,
    Manrope_700Bold,
    Manrope_800ExtraBold,
  });
  const ready = fontsLoaded || !!fontError;
  const { theme } = usePreferences();
  const phoneScheme = useColorScheme();
  const scheme = theme === 'system' ? (phoneScheme === 'dark' ? 'dark' : 'light') : theme;
  // Switch the palette before anything renders with it.
  applyScheme(scheme);

  // The splash screen stays up until fonts are loaded and the saved session is checked (see RootStack).
  if (!ready) return null;

  return (
    <SafeAreaProvider>
      <AppProvider>
        <StatusBar style={scheme === 'dark' ? 'light' : 'dark'} />
        {/* Re-created on a theme change so every screen redraws in the new colours. */}
        <RootStack key={scheme} />
      </AppProvider>
    </SafeAreaProvider>
  );
}

function RootStack() {
  const { member, sessionChecked } = useApp();
  const signedIn = !!member;

  useEffect(() => {
    if (sessionChecked) SplashScreen.hideAsync().catch(() => {});
  }, [sessionChecked]);

  if (!sessionChecked) return null;

  return (
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.bgMid } }}>
      <Stack.Protected guard={!signedIn}>
        <Stack.Screen name="index" options={{ contentStyle: { backgroundColor: brand.terracotta } }} />
        <Stack.Screen name="onboarding" options={{ animation: 'fade' }} />
        <Stack.Screen name="login" />
        <Stack.Screen name="forgot-password" />
        <Stack.Screen name="join" />
      </Stack.Protected>

      {/* Readable signed in or out (linked from Join). */}
      <Stack.Screen name="legal/[doc]" />

      <Stack.Protected guard={signedIn}>
        <Stack.Screen name="(tabs)" options={{ animation: 'fade' }} />
        <Stack.Screen name="class/[id]" options={{ contentStyle: { backgroundColor: brandColors.ink } }} />
        <Stack.Screen name="membership" />
        <Stack.Screen name="calorie-goal" />
        <Stack.Screen name="check-in" />
        <Stack.Screen name="billing" />
        <Stack.Screen name="plans" />
        <Stack.Screen name="settings" />
        <Stack.Screen name="notifications" />
        <Stack.Screen name="coach/[id]" />
        <Stack.Screen name="workout/[id]" />
        <Stack.Screen name="exercise/[id]" />
        <Stack.Screen name="program" />
        <Stack.Screen name="my-profile" />
        <Stack.Screen name="refer" />
        <Stack.Screen name="help" />
        <Stack.Screen name="feedback" />
        <Stack.Screen name="delete-account" />
        <Stack.Screen name="run-club" />
        <Stack.Screen name="challenge/[id]" />
      </Stack.Protected>
    </Stack>
  );
}
