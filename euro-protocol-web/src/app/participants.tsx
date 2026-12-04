import { router } from 'expo-router';
import { useState } from 'react';
import { Button, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

export default function ParticipantsScreen() {
  const [p1Name, setP1Name] = useState('');
  const [p1Birth, setP1Birth] = useState('');
  const [p1Car, setP1Car] = useState('');
  const [p1Phone, setP1Phone] = useState('');

  const [p2Name, setP2Name] = useState('');
  const [p2Birth, setP2Birth] = useState('');
  const [p2Car, setP2Car] = useState('');
  const [p2Phone, setP2Phone] = useState('');

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Інформація про учасників</Text>

      <View style={styles.section}>
        <Text style={styles.bold}>1-ий учасник ДТП</Text>

        <Text>ПІП</Text>
        <TextInput
          style={styles.input}
          value={p1Name}
          onChangeText={setP1Name}
          placeholder="Іваненко Іван Іванович"
        />

        <Text>Дата народження</Text>
        <TextInput
          style={styles.input}
          value={p1Birth}
          onChangeText={setP1Birth}
          placeholder="ДД.ММ.РРРР"
        />

        <Text>Номер авто</Text>
        <TextInput
          style={styles.input}
          value={p1Car}
          onChangeText={setP1Car}
          placeholder="АА 1234 ВВ"
        />

        <Text>Телефон</Text>
        <TextInput
          style={styles.input}
          value={p1Phone}
          onChangeText={setP1Phone}
          placeholder="+380..."
          keyboardType="phone-pad"
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.bold}>2-ий учасник ДТП</Text>

        <Text>ПІП</Text>
        <TextInput
          style={styles.input}
          value={p2Name}
          onChangeText={setP2Name}
          placeholder="Петренко Петро Петрович"
        />

        <Text>Дата народження</Text>
        <TextInput
          style={styles.input}
          value={p2Birth}
          onChangeText={setP2Birth}
          placeholder="ДД.ММ.РРРР"
        />

        <Text>Номер авто</Text>
        <TextInput
          style={styles.input}
          value={p2Car}
          onChangeText={setP2Car}
          placeholder="КА 5678 СЕ"
        />

        <Text>Телефон</Text>
        <TextInput
          style={styles.input}
          value={p2Phone}
          onChangeText={setP2Phone}
          placeholder="+380..."
          keyboardType="phone-pad"
        />
      </View>

      <Button title="ПРОДОВЖИТИ" onPress={() => router.push('/location')} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    gap: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  section: {
    gap: 8,
    padding: 12,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 6,
  },
  bold: {
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 8,
    borderRadius: 4,
  },
});
