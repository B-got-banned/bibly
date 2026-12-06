import React, { useState, useEffect } from 'react';
import { Modal, View, Text, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../theme/ThemeContext';
import { fonts } from '../theme/typography';
import PrimaryButton from './PrimaryButton';
import { to12h, to24h } from '../utils/time';
import { useFonts } from 'expo-font';
import { Manrope_300Light } from '@expo-google-fonts/manrope';

// OWNER: Chieto. The "Set Delivery Time" popup. See docs/design/8.
// Props: visible, hour (24h), minute, onSave(hour24, minute), onCancel()
export default function TimePickerModal({ visible, hour, minute, onSave, onCancel }) {
  const { colors } = useTheme();
    const [lightLoaded] = useFonts({ Manrope_300Light });
  const [h12, setH12] = useState(7);
  const [min, setMin] = useState(30);
  const [period, setPeriod] = useState('AM');

  // Each time the popup opens, load the time it was given
  useEffect(() => {
    if (visible) {
      const t = to12h(hour);
      setH12(t.hour);
      setMin(minute);
      setPeriod(t.period);
    }
  }, [visible]);

  const pad = (n) => String(n).padStart(2, '0');
    // Move the hour by +1 or -1, wrapping around 12 -> 1 and 1 -> 12
  const changeHour = (delta) => setH12(((h12 - 1 + delta + 12) % 12) + 1);

  // Move the minute by +1 or -1, wrapping around 59 -> 0 and 0 -> 59
  const changeMin = (delta) => setMin((min + delta + 60) % 60);

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onCancel}>
      <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', padding: 24 }}>
        <View style={{ backgroundColor: colors.bg, borderRadius: 32, padding: 24 }}>
          <Text style={{ color: colors.text, fontFamily: fonts.headingBold, fontSize: 24, textAlign: 'center', marginBottom: 24 }}>
            Set Delivery Time
          </Text>

                    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginBottom: 24 }}>
            <View style={{ alignItems: 'center' }}>
              <Pressable onPress={() => changeHour(1)} hitSlop={12}>
                <Ionicons name="chevron-up" size={24} color={colors.muted} />
              </Pressable>
              <View style={{ borderBottomWidth: 1, borderBottomColor: colors.border, paddingHorizontal: 14, marginVertical: 4 }}>
                <Text style={{ color: colors.text, fontSize: 44,fontFamily: lightLoaded ? 'Manrope_300Light' : fonts.body , textAlign: 'center' }}>{pad(h12)}</Text>
              </View>
              <Pressable onPress={() => changeHour(-1)} hitSlop={12}>
                <Ionicons name="chevron-down" size={24} color={colors.muted} />
              </Pressable>
            </View>

            <Text style={{ color: colors.muted, fontSize: 32, marginHorizontal: 16 }}>:</Text>

            <View style={{ alignItems: 'center' }}>
              <Pressable onPress={() => changeMin(1)} hitSlop={12}>
                <Ionicons name="chevron-up" size={24} color={colors.muted} />
              </Pressable>
                           <View style={{ borderBottomWidth: 1, borderBottomColor: colors.border, paddingHorizontal: 14, marginVertical: 4 }}>
                <Text style={{ color: colors.text, fontSize: 44,fontFamily: lightLoaded ? 'Manrope_300Light' : fonts.body, textAlign: 'center' }}>{pad(min)}</Text>
              </View>
              <Pressable onPress={() => changeMin(-1)} hitSlop={12}>
                <Ionicons name="chevron-down" size={24} color={colors.muted} />
              </Pressable>
            </View>

                        <View style={{ marginLeft: 16 }}>
              {['AM', 'PM'].map((p) => (
                <Pressable
                  key={p}
                  onPress={() => setPeriod(p)}
                  style={{
                    paddingVertical: 10,
                    paddingHorizontal: 18,
                    borderRadius: 6,
                    marginVertical: 4,
                    backgroundColor: period === p ? colors.button : 'transparent',
                    borderWidth: 1,
                    borderColor: period === p ? colors.button : colors.border,
                    alignItems: 'center', 
                  }}
                >
                  <Text style={{ color: period === p ? colors.buttonText : colors.muted, fontWeight: '600' }}>{p}</Text>
                </Pressable>
              ))}
            </View>
          </View>

                             <Pressable
            onPress={() => onSave(to24h(h12, period), min)}
            style={{ backgroundColor: colors.button, borderRadius: 16, paddingVertical: 18, alignItems: 'center', marginTop: 8 }}
          >
            <Text style={{ color: colors.buttonText, fontWeight: '700', fontSize: 15, letterSpacing: 1.5 }}>SAVE TIME</Text>
          </Pressable>
          <Text onPress={onCancel} style={{ textAlign: 'center', marginTop: 20, fontSize: 16, color: colors.muted }}>Cancel</Text>
        </View>
      </View>
    </Modal>
  );
}