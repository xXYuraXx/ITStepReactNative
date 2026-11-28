import { Text, View, StyleSheet, Pressable, Button } from "react-native";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useAppSelector } from "./redux/hooks";
import { selectCount, setValue } from "./redux/slices/menuSlice";

enum TaskState {
  InProgress = "IN_PROGRESS",
  Done = "DONE",
}

interface TaskItem {
  id: string;
  title: string;
  state: TaskState;
}



export default function Index() {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const dispatch = useDispatch();
  const count = useAppSelector(selectCount);

  const [currentTasks, setCurrentTasks] = useState<TaskItem[]>([
    { id: crypto.randomUUID(), title: "My task need to do work", state: TaskState.InProgress},
    { id: crypto.randomUUID(), title: "My second task and more work", state: TaskState.InProgress},
    { id: crypto.randomUUID(), title: "My 3 task and more work", state: TaskState.InProgress},
    { id: crypto.randomUUID(), title: "My fouuuurr task and more work", state: TaskState.InProgress},
  ]);

  const toggleTask = (id: string) => {
    const nextIds = selectedIds.includes(id)
      ? selectedIds.filter(x => x !== id)
      : [...selectedIds, id];

    setSelectedIds(nextIds);
    updateTaskCount(currentTasks.length - nextIds.length);
  };

  const removeTask = (id: string) => {
    const newTasks = currentTasks.filter(x => x.id !== id);
    if (selectedIds.includes(id)) {
      updateTaskCount(newTasks.length - (selectedIds.length - 1));
    } else {
      updateTaskCount(newTasks.length - selectedIds.length);
    }
    setSelectedIds(prev => prev.filter(x => x !== id));
    setCurrentTasks(newTasks);
    
  }

  const updateTaskCount = (count: number | undefined = undefined) => {
    if (count === undefined) {
      dispatch(setValue(currentTasks.length - selectedIds.length));
    } else {
      dispatch(setValue(count));
    }
  }

  useEffect(() => {
    updateTaskCount();
  }, [])

  return (
    <View style={styles.container}>
      <View>
        {currentTasks.map((x) => {
          const id = x.id;
          const isDone = selectedIds.includes(id);
          
          return (
            <View key={id} style={styles.row}>
              <Pressable style={{width: 300}} onPress={() => toggleTask(id)}>
                <Text style={isDone ? {textDecorationLine: "line-through"} : {}}>{x.title}</Text>
              </Pressable>
              <Text style={isDone ? styles.task_done : styles.task_in_progress}>
                {isDone ? "Done" : "In progress"}
              </Text>
              <Button onPress={() => removeTask(id)} title="Видалити" />
            </View>
          )
        })}
      </View>
      <Text>Uncompleted tasks: {count}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  task_done: {
    padding: 5,
    color: "black",
    backgroundColor: "lime",
    borderRadius: 5,
    width: 80,
    textAlign: "center",
  },

  task_in_progress: {
    padding: 5,
    color: "black",
    backgroundColor: "yellow",
    borderRadius: 5,
    width: 80,
    textAlign: "center",
  },

  
});
