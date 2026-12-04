import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, Button, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

const CONDITIONS = [
  'В ДТП приймають участь тільки 2 учасники',
  'Пошкоджені тільки автомобілі, інше майно не пошкоджено',
  'Немає травмованих або загиблих',
  'Водії не вживали алкоголь або наркотичні речовини',
  'Водії не вживали лікарські засоби, що знижують увагу',
  'Водії мають діючі поліси ОСЦПВ',
  'Водії дійшли згоди щодо обставин ДТП',
  'Водії мають при собі справні мобільні телефони',
  'Автомобілі без причепів',
];

export default function ConditionsScreen() {
  const [checked, setChecked] = useState<boolean[]>(CONDITIONS.map(() => false));

  const toggleItem = (index: number) => {
    setChecked((prev) => prev.map((item, i) => (i === index ? !item : item)));
  };

  const handleContinue = () => {
    const allChecked = checked.every(Boolean);
    if (!allChecked) {
      const msg = 'Будь ласка, підтвердіть усі умови оформлення європротоколу.';
      if (Platform.OS === 'web') {
        window.alert(msg);
      } else {
        Alert.alert('Увага', msg);
      }
      return;
    }
    router.push('/datetime');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Умови оформлення</Text>
      <Text>
        Позначте галочками всі умови, щоб продовжити оформлення європротоколу:
      </Text>

      <View style={styles.list}>
        {CONDITIONS.map((text, index) => (
          <Pressable key={index} style={styles.row} onPress={() => toggleItem(index)}>
            <View style={[styles.checkbox, checked[index] && styles.checkboxChecked]}>
              {checked[index] && <Text style={styles.checkmark}>✓</Text>}
            </View>
            <Text style={styles.label}>{text}</Text>
          </Pressable>
        ))}
      </View>

      <Button title="ПРОДОВЖИТИ" onPress={handleContinue} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    gap: 15,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  list: {
    gap: 12,
    marginVertical: 10,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderWidth: 2,
    borderColor: '#007AFF',
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {
    backgroundColor: '#007AFF',
  },
  checkmark: {
    color: 'white',
    fontWeight: 'bold',
  },
  label: {
    flex: 1,
    fontSize: 15,
  },
});
