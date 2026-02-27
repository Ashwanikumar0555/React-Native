import { TextInput, StyleSheet } from 'react-native'
import { COLORS } from '../constants/colors'

export default function Input(props: any) {
  return (
    <TextInput
      {...props}
      placeholderTextColor="#888"
      style={styles.input}
    />
  )
}

const styles = StyleSheet.create({
  input: {
    backgroundColor: COLORS.card,
    color: COLORS.text,
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
})