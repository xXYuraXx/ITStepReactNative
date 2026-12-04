import { router } from 'expo-router';
import { useState } from 'react';
import { Button, StyleSheet, Text, TextInput, View } from 'react-native';

export default function DateTimeScreen() {
  const now = new Date();
  const formatDate = (d: Date) => d.toLocaleDateString('uk-UA');
  const formatTime = (d: Date) =>
    d.toLocaleTimeString('uk-UA', { hour: '2-digit', minute: '2-digit' });

  const [date, setDate] = useState(formatDate(now));
  const [time, setTime] = useState(formatTime(now));

  const setCurrentDateTime = () => {
    const current = new Date();
    setDate(formatDate(current));
    setTime(formatTime(current));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Дата та час події</Text>

      <View style={styles.field}>
        <Text>Дата події:</Text>
        <TextInput
          style={styles.input}
          value={date}
          onChangeText={setDate}
          placeholder="ДД.ММ.РРРР"
        />
      </View>

      <View style={styles.field}>
        <Text>Час події:</Text>
        <TextInput
          style={styles.input}
          value={time}
          onChangeText={setTime}
          placeholder="ГГ:ХХ"
        />
      </View>

      <Button title="Встановити поточний час" onPress={setCurrentDateTime} color="#666" />
      <Button title="ПРОДОВЖИТИ" onPress={() => router.push('/participants')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    gap: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  field: {
    gap: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 4,
    fontSize: 16,
  },
});
