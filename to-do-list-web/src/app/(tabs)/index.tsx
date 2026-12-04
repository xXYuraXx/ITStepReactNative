import {
  Text,
  View,
  StyleSheet,
  Pressable,
  FlatList,
  ActivityIndicator,
  TextInput,
} from "react-native";
import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useForm, Controller } from "react-hook-form";
import { useDispatch } from "react-redux";
import { useAppSelector } from "../redux/hooks";
import { selectCount, setValue } from "../redux/slices/menuSlice";

type Priority = "low" | "medium" | "high";
type Status = "to-do" | "done";

interface TodoItem {
  id: number;
  todo: string;
  completed: boolean;
  status?: Status;
  date?: string;
  priority?: Priority;
  userId?: number;
}

interface TaskFormData {
  title: string;
  date: string;
  priority: Priority;
}

const PRIORITY_LABELS: Record<Priority, string> = {
  low: "Низький",
  medium: "Середній",
  high: "Високий",
};

const PRIORITIES: Priority[] = ["low", "medium", "high"];
const STORAGE_KEY = "todos";

export default function Index() {
  const dispatch = useDispatch();
  const count = useAppSelector(selectCount);

  const [todos, setTodos] = useState<TodoItem[]>([]);
  const [loading, setLoading] = useState(true);

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<TaskFormData>({
    defaultValues: {
      title: "",
      date: new Date().toLocaleDateString("uk-UA"),
      priority: "medium",
    },
  });

  useEffect(() => {
    const loadTodos = async () => {
      try {
        const saved = await AsyncStorage.getItem(STORAGE_KEY);
        if (saved !== null) {
          const list: TodoItem[] = JSON.parse(saved);
          setTodos(list);
          dispatch(setValue(list.filter((item) => !item.completed).length));
          return;
        }

        const res = await fetch("https://dummyjson.com/todos");
        const data = await res.json();
        const list: TodoItem[] = (data.todos || []).map((item: TodoItem) => ({
          ...item,
          status: item.completed ? "done" : "to-do",
        }));
        setTodos(list);
        dispatch(setValue(list.filter((item) => !item.completed).length));
      } catch (e) {
        console.error("Помилка завантаження завдань:", e);
      } finally {
        setLoading(false);
      }
    };

    loadTodos();
  }, [dispatch]);

  useEffect(() => {
    if (!loading) {
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(todos)).catch((e) =>
        console.error("Помилка збереження завдань:", e)
      );
    }
  }, [todos, loading]);

  const onSubmit = (data: TaskFormData) => {
    const newTask: TodoItem = {
      id: Date.now(),
      todo: data.title.trim(),
      date: data.date.trim(),
      priority: data.priority,
      status: "to-do",
      completed: false,
    };

    const updated = [newTask, ...todos];
    setTodos(updated);
    dispatch(setValue(updated.filter((item) => !item.completed).length));
    reset();
  };

  const toggleTask = (id: number) => {
    const updated = todos.map((item) => {
      if (item.id !== id) return item;
      const completed = !item.completed;
      return {
        ...item,
        completed,
        status: completed ? ("done" as Status) : ("to-do" as Status),
      };
    });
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

      <View style={styles.form}>
        <Text style={styles.formTitle}>Нове завдання</Text>

        <Text style={styles.label}>Назва</Text>
        <Controller
          control={control}
          name="title"
          rules={{ required: "Введіть назву завдання" }}
          render={({ field: { onChange, onBlur, value } }) => (
            <TextInput
              style={styles.input}
              placeholder="Наприклад: Купити продукти"
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
            />
          )}
        />
        {errors.title && <Text style={styles.error}>{errors.title.message}</Text>}

        <Text style={styles.label}>Дата</Text>
        <Controller
          control={control}
          name="date"
          rules={{ required: "Введіть дату" }}
          render={({ field: { onChange, onBlur, value } }) => (
            <TextInput
              style={styles.input}
              placeholder="ДД.ММ.РРРР"
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
            />
          )}
        />
        {errors.date && <Text style={styles.error}>{errors.date.message}</Text>}

        <Text style={styles.label}>Пріоритет</Text>
        <Controller
          control={control}
          name="priority"
          render={({ field: { onChange, value } }) => (
            <View style={styles.priorityRow}>
              {PRIORITIES.map((p) => (
                <Pressable
                  key={p}
                  style={[
                    styles.priorityBtn,
                    value === p && styles.priorityBtnActive,
                  ]}
                  onPress={() => onChange(p)}
                >
                  <Text
                    style={[
                      styles.priorityText,
                      value === p && styles.priorityTextActive,
                    ]}
                  >
                    {PRIORITY_LABELS[p]}
                  </Text>
                </Pressable>
              ))}
            </View>
          )}
        />

        <Pressable style={styles.submitBtn} onPress={() => handleSubmit(onSubmit)()}>
          <Text style={styles.submitText}>Додати завдання</Text>
        </Pressable>
      </View>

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
                <View style={styles.todoContent}>
                  <Text style={[styles.todoText, item.completed && styles.todoDone]}>
                    {item.todo}
                  </Text>
                  {(item.date || item.priority) && (
                    <Text style={styles.meta}>
                      {item.date ? `Дата: ${item.date}` : ""}
                      {item.date && item.priority ? " • " : ""}
                      {item.priority
                        ? `Пріоритет: ${PRIORITY_LABELS[item.priority]}`
                        : ""}
                    </Text>
                  )}
                </View>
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
  form: {
    backgroundColor: "#FFF",
    borderRadius: 8,
    padding: 14,
    marginBottom: 14,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  formTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#222",
    marginBottom: 10,
  },
  label: {
    fontSize: 13,
    fontWeight: "600",
    color: "#444",
    marginBottom: 4,
    marginTop: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 8,
    fontSize: 14,
    backgroundColor: "#FAFAFA",
  },
  error: {
    color: "#DC2626",
    fontSize: 12,
    marginTop: 2,
  },
  priorityRow: {
    flexDirection: "row",
    gap: 8,
    marginTop: 4,
  },
  priorityBtn: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    alignItems: "center",
    backgroundColor: "#FAFAFA",
  },
  priorityBtnActive: {
    backgroundColor: "#4A90E2",
    borderColor: "#4A90E2",
  },
  priorityText: {
    fontSize: 13,
    color: "#333",
  },
  priorityTextActive: {
    color: "#FFF",
    fontWeight: "600",
  },
  submitBtn: {
    backgroundColor: "#4A90E2",
    borderRadius: 6,
    paddingVertical: 10,
    alignItems: "center",
    marginTop: 12,
  },
  submitText: {
    color: "#FFF",
    fontSize: 15,
    fontWeight: "600",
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
  todoContent: {
    flex: 1,
  },
  todoText: {
    fontSize: 14,
    color: "#222",
  },
  todoDone: {
    textDecorationLine: "line-through",
    color: "#888",
  },
  meta: {
    fontSize: 12,
    color: "#666",
    marginTop: 2,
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
