import { ActivityIndicator, View } from 'react-native'
import { COLORS } from '../constants/colors'

export default function Loader() {
  return (
    <View style={{ marginTop: 20 }}>
      <ActivityIndicator size="large" color={COLORS.primary} />
    </View>
  )
}