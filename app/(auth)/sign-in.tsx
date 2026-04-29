import { View, Text } from 'react-native'
import React from 'react'
import { Link } from 'expo-router'

const SignIn = () => {
  return (
    <View>
      <Text>Sign In</Text>
      <Link href="/">Go back to Home</Link>
    </View>
  )
}

export default SignIn
