// components/ButtonComponent.jsx
import React from 'react';
import { View, Button } from 'react-native';

export default function ButtonComponent({ title, onPress, style }) {
  return (
    <View style={style}>
      <Button title={title} onPress={onPress} />
    </View>
  );
}