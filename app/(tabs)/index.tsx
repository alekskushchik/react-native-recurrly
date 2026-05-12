import { Link } from 'expo-router';
import { Text } from 'react-native';
import { SafeAreaView as RNSafeAreaView } from 'react-native-safe-area-context';
import { styled } from 'nativewind';

const SafeAreaView = styled(RNSafeAreaView);

export default function App() {
  return (
    <SafeAreaView className="flex-1 items-center justify-center bg-white">
      <Text className="text-xl font-bold text-primary">Welcome to Nativewind!</Text>
      <Link href="/Onboarding" className="mt-4 rounded bg-success px-4 py-2 text-white">
        Go to Onboarding
      </Link>

      <Link href="/(auth)/sign-in" className="mt-4 rounded bg-primary px-4 py-2 text-white">
        Sign In
      </Link>

      <Link href="/(auth)/sign-up" className="mt-4 rounded bg-primary px-4 py-2 text-white">
        Sign Up
      </Link>

      <Link
        href={{
          pathname: '/subscriptions/[id]',
          params: { id: 'spotify' },
        }}
        className="mt-4 rounded bg-primary px-4 py-2 text-white"
      >
        Spotify Subscriptions
      </Link>
    </SafeAreaView>
  );
}
