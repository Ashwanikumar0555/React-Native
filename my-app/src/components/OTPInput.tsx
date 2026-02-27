import { TextInput, StyleSheet } from 'react-native'

export default function OTPInput({ value, onChange }: any) {
  return (
    <TextInput
      style={styles.input}
      keyboardType="number-pad"
      maxLength={6}
      value={value}
      onChangeText={onChange}
    />
  )
}

const styles = StyleSheet.create({
  input: {
    backgroundColor: '#1e293b',
    color: '#fff',
    padding: 15,
    borderRadius: 12,
    textAlign: 'center',
    fontSize: 20,
  },
})