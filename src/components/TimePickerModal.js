import React from 'react';
import { Modal, View, Text } from 'react-native';
import { useTheme } from '../theme/ThemeContext';
import PrimaryButton from './PrimaryButton';

// OWNER: Chieto. The "Set Delivery Time" popup. See docs/design/8.
// Props: visible, hour (24h), minute, onSave(hour24, minute), onCancel()
// TODO: up/down arrows for hour & minute, AM/PM toggle, SAVE TIME button, Cancel link.
// Use to12h / to24h from utils/time.js.
export default function TimePickerModal({ visible, hour, minute, onSave, onCancel }) {
  const { colors } = useTheme();
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onCancel}>
      <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', padding: 24 }}>
        <View style={{ backgroundColor: '#fff', borderRadius: 32, padding: 24 }}>
          <Text style={{ color: '#000' }}>TODO: time picker UI ({hour}:{minute})</Text>
          <PrimaryButton title="Save time" onPress={() => onSave(hour, minute)} />
          <Text onPress={onCancel} style={{ textAlign: 'center', marginTop: 16, color: colors.muted }}>Cancel</Text>
        </View>
      </View>
    </Modal>
  );
}
