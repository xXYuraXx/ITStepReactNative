import { router } from 'expo-router';
import { Button, StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>ЕЛЕКТРОННИЙ ЄВРОПРОТОКОЛ</Text>
      <Text style={styles.subtitle}>Оформлення повідомлення про ДТП</Text>
      <Button title="ОФОРМИТИ ПРОТОКОЛ" onPress={() => router.push('/conditions')} />
      <Text style={styles.footer}>МТСБУ</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    gap: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 15,
    color: 'gray',
    textAlign: 'center',
  },
  footer: {
    marginTop: 30,
    fontWeight: 'bold',
  },
});
