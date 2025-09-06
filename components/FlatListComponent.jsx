// components/FlatListComponent.jsx
import React from 'react';
import { FlatList } from 'react-native';
import styles from '../styles/styles';

export default function FlatListComponent({ data, keyExtractor, renderItem }) {
  return (
    <FlatList
      data={data}
      keyExtractor={keyExtractor}
      renderItem={renderItem}
      contentContainerStyle={styles.scrollContent}
    />
  );
}