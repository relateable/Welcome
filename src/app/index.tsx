import { Redirect } from 'expo-router';

// Entry route: send users to the login screen until auth state is wired up.
export default function Index() {
  return <Redirect href="/login" />;
}
