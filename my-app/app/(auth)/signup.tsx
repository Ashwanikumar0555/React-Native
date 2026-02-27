import { View, Text, Alert } from 'react-native'
import { useState } from 'react'
import Input from '../../src/components/Input'
import Button from '../../src/components/Button'
import { registerUser } from '../../src/services/authService'
import { router } from 'expo-router'

export default function Signup() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSignup = async () => {
    try {
      await registerUser({ name, email, password })
      Alert.alert('OTP sent to your email')
      router.push('/(auth)/otp?email=' + email)
    } catch (error: any) {
      Alert.alert('Signup Failed')
    }
  }

  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 20 }}>
      <Text style={{ fontSize: 24, marginBottom: 20 }}>Signup</Text>

      <Input placeholder="Name" onChangeText={setName} />
      <Input placeholder="Email" onChangeText={setEmail} />
      <Input placeholder="Password" secureTextEntry onChangeText={setPassword} />

      <Button title="Register" onPress={handleSignup} />
    </View>
  )
}