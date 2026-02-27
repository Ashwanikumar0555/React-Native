import { View, Text } from 'react-native'
import Button from '../../src/components/Button'
import { useAuth } from '../../src/hooks/useAuth'

export default function Profile() {
  const { logout } = useAuth()

  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 20 }}>
      <Text>Profile</Text>
      <Button title="Logout" onPress={logout} />
    </View>
  )
}