import { View, Text } from 'react-native'
import React from 'react'
import { Link } from 'expo-router'
import { SafeAreaView as RNSafeAreaView } from 'react-native-safe-area-context';
import { styled } from 'nativewind';

const SafeAreaView = styled(RNSafeAreaView);

const SignIn = () => {
  return (
    <SafeAreaView className="flex-1 items-center bg-white">
      <Text>Sign In</Text>
      <Link href="/">Go back to Home</Link>
    </SafeAreaView>
  )
}

export default SignIn
