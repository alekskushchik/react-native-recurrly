import React from 'react';
import { Text, View } from 'react-native';
import { Link } from 'expo-router';

const SignUp = () => {
  return (
    <View>
      <Text>Sign Up</Text>
      <Link href="/">Go back to Home</Link>
    </View>
  );
};

export default SignUp;
