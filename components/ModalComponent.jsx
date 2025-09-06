// components/ModalComponent.jsx
import React from 'react';
import { View, Text, Modal, TouchableOpacity } from 'react-native';
import styles from '../styles/styles';

export default function ModalComponent({ visivel, onFechar, titulo, children }) {
  return (
    <Modal visible={visivel} transparent animationType="slide">
      <View style={styles.modalBackdrop}>
        <View style={styles.modalCard}>
          {titulo && <Text style={styles.modalTitulo}>{titulo}</Text>}
          {children}
          <TouchableOpacity
            style={styles.touchable}
            onPress={onFechar}
          >
            <Text style={styles.touchableText}>Fechar</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}