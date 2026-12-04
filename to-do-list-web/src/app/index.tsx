import { Text, View, StyleSheet, Pressable, FlatList, ActivityIndicator } from "react-native";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useAppSelector } from "./redux/hooks";
import { selectCount, setValue } from "./redux/slices/menuSlice";

interface TodoItem {
  id: number;
  todo: string;
  completed: boolean;
  userId: number;
}

export default function Index() {
  const dispatch = useDispatch();
  const count = useAppSelector(selectCount);

  const [todos, setTodos] = useState<TodoItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://dummyjson.com/todos")
      .then((res) => res.json())
      .then((data) => {
        const list: TodoItem[] = data.todos || [];
        setTodos(list);
        dispatch(setValue(list.filter((item) => !item.completed).length));
      })
      .finally(() => setLoading(false));
  }, [dispatch]);

  const toggleTask = (id: number) => {
    const updated = todos.map((item) =>
      item.id === id ? { ...item, completed: !item.completed } : item
    );
    setTodos(updated);
    dispatch(setValue(updated.filter((item) => !item.completed).length));
  };

  const today = new Date().toLocaleDateString("uk-UA", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Список завдань</Text>
      <Text style={styles.date}>{today}</Text>

      {loading ? (
        <ActivityIndicator size="large" color="#4A90E2" style={styles.loader} />
      ) : (
        <FlatList
          data={todos}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <Pressable style={styles.card} onPress={() => toggleTask(item.id)}>
              <View style={styles.left}>
                <View style={[styles.circle, item.completed && styles.circleDone]}>
                  {item.completed && <Text style={styles.check}>✓</Text>}
                </View>
                <Text style={[styles.todoText, item.completed && styles.todoDone]}>
                  {item.todo}
                </Text>
              </View>
              <Text style={styles.status}>
                {item.completed ? "Виконано" : "В процесі"}
              </Text>
            </Pressable>
          )}
        />
      )}

      <View style={styles.footer}>
        <Text style={styles.footerText}>Невиконаних завдань: {count}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FA",
    paddingTop: 40,
    paddingHorizontal: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    color: "#222",
  },
  date: {
    fontSize: 16,
    fontWeight: "600",
    color: "#444",
    marginTop: 16,
    marginBottom: 12,
  },
  loader: {
    marginTop: 40,
  },
  list: {
    paddingBottom: 20,
    gap: 10,
  },
  card: {
    backgroundColor: "#FFF",
    borderRadius: 8,
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  left: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    gap: 10,
    marginRight: 8,
  },
  circle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.5,
    borderColor: "#CCC",
    alignItems: "center",
    justifyContent: "center",
  },
  circleDone: {
    backgroundColor: "#4ECDC4",
    borderColor: "#4ECDC4",
  },
  check: {
    color: "#FFF",
    fontSize: 13,
    fontWeight: "bold",
  },
  todoText: {
    fontSize: 14,
    color: "#222",
    flex: 1,
  },
  todoDone: {
    textDecorationLine: "line-through",
    color: "#888",
  },
  status: {
    fontSize: 12,
    color: "#777",
  },
  footer: {
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: "#E5E7EB",
    alignItems: "center",
  },
  footerText: {
    fontSize: 14,
    color: "#555",
  },
});
