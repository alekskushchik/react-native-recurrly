import React from 'react';
import { Text, View } from 'react-native';
import { Link } from 'expo-router';
import { SafeAreaView as RNSafeAreaView } from 'react-native-safe-area-context';
import { styled } from 'nativewind';

const SafeAreaView = styled(RNSafeAreaView);

const SignUp = () => {
  return (
    <SafeAreaView className="flex-1 items-center bg-white">
      <Text>Sign Up</Text>
      <Link href="/">Go back to Home</Link>
    </SafeAreaView>
  );
};

export default SignUp;
