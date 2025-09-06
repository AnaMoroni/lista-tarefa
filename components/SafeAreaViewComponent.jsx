// components/SafeAreaViewComponent.jsx
import React from 'react';
import { SafeAreaView } from 'react-native';
import styles from '../styles/styles';

export default function SafeAreaViewComponent({ children }) {
  return (
    <SafeAreaView style={styles.container}>
      {children}
    </SafeAreaView>
  );
}