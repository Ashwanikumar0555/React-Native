import { View, Text, Alert } from 'react-native'
import { useState } from 'react'
import { useLocalSearchParams, router } from 'expo-router'
import Input from '../../src/components/Input'
import Button from '../../src/components/Button'
import { verifyOTP } from '../../src/services/authService'
import { useAuth } from '../../src/hooks/useAuth'

export default function OTP() {
  const { email } = useLocalSearchParams()
  const [otp, setOtp] = useState('')
  const { login } = useAuth()

  const handleVerify = async () => {
    try {
      const res = await verifyOTP({ email, otp })
      login(res.token)
      router.replace('/(tabs)/home')
    } catch (error) {
      Alert.alert('Invalid OTP')
    }
  }

  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 20 }}>
      <Text style={{ fontSize: 24, marginBottom: 20 }}>
        Enter OTP sent to email
      </Text>

      <Input placeholder="Enter OTP" onChangeText={setOtp} />

      <Button title="Verify OTP" onPress={handleVerify} />
    </View>
  )
}