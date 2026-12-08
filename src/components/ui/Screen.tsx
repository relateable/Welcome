import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors, spacing } from '@/constants/theme';

type ScreenProps = {
  title: string;
  children?: React.ReactNode;
};

export function Screen({ title, children }: ScreenProps) {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <View style={styles.body}>{children}</View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  // Transparent so the app-wide background image (set in src/app/_layout.tsx) shows through.
  container: { flex: 1, padding: spacing.lg },
  title: { fontSize: 28, fontWeight: '700', color: colors.text },
  body: { flex: 1, marginTop: spacing.md },
});
