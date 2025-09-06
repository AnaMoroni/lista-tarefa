// components/TextInputComponent.jsx
import React from 'react';
import { View, TextInput } from 'react-native';
import styles from '../styles/styles';

export default function TextInputComponent({ valor, setValor, placeholder, style }) {
  return (
    <View style={style}>
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        value={valor}
        onChangeText={setValor}
      />
    </View>
  );
}