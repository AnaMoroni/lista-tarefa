// components/TouchableOpacityComponent.jsx
import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import styles from '../styles/styles';

export default function TouchableOpacityComponent({ title, onPress, estilo, children }) {
  return (
    <TouchableOpacity
      style={[styles.touchable, estilo]}
      onPress={onPress}
    >
      {children || <Text style={styles.touchableText}>{title}</Text>}
    </TouchableOpacity>
  );
}