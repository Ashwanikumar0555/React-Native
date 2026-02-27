import { Tabs } from 'expo-router'
import { useAuth } from '../../src/hooks/useAuth'
import { Redirect } from 'expo-router'

export default function TabsLayout() {
  const { user } = useAuth()

  if (!user) return <Redirect href="/(auth)/login" />

  return <Tabs screenOptions={{ headerShown: false }} />
}