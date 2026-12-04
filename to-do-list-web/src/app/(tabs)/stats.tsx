import { View, Text, StyleSheet } from "react-native";
import { useAppSelector } from "../redux/hooks";
import { selectCount } from "../redux/slices/menuSlice";

export default function StatsScreen() {
  const count = useAppSelector(selectCount);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Статистика завдань</Text>
      <View style={styles.card}>
        <Text style={styles.label}>Невиконаних завдань:</Text>
        <Text style={styles.value}>{count}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FA",
    padding: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#222",
    marginBottom: 20,
  },
  card: {
    backgroundColor: "#FFF",
    borderRadius: 8,
    padding: 24,
    alignItems: "center",
    width: "100%",
    maxWidth: 320,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  label: {
    fontSize: 16,
    color: "#555",
    marginBottom: 8,
  },
  value: {
    fontSize: 36,
    fontWeight: "bold",
    color: "#4A90E2",
  },
});
