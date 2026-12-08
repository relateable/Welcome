import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';

import { BlurBackground } from '@/components/BlurBackground';

export default function RootLayout() {
  return (
    <View style={styles.root}>
      <BlurBackground>
        <Stack screenOptions={{ headerShown: false, contentStyle: styles.transparent }} />
        <StatusBar style="auto" />
      </BlurBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#eef0f3' },
  transparent: { backgroundColor: 'transparent' },
});
