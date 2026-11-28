import { Text, View, StyleSheet, Pressable, Button } from "react-native";
import { Checkbox } from "expo-checkbox"
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useAppSelector } from "./redux/hooks";
import { plus, reset, selectCount, setValue } from "./redux/slices/menuSlice";

interface TaskItem {
  title: string;
}

const TASKS: TaskItem[] = [
  { title: "My task need to do work"},
  { title: "My second task and more work"},
  { title: "My 3 task and more work"},
  { title: "My fouuuurr task and more work"},
];

export default function Index() {
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const dispatch = useDispatch();
  const count = useAppSelector(selectCount);

  const toggleTask = (idx: number) => {
    const nextIds = selectedIds.includes(idx)
      ? selectedIds.filter(x => x !== idx)
      : [...selectedIds, idx];

    setSelectedIds(nextIds);
    dispatch(setValue(TASKS.length - nextIds.length))
  };

  useEffect(() => {
    dispatch(setValue(TASKS.length - selectedIds.length))
  }, [])

  return (
    <View style={styles.container}>
      <View style={styles.listItem}>
        {TASKS.map((x, idx) => {
          const isChecked = selectedIds.includes(idx);

          return (
            <Pressable style={styles.row} key={idx} onPress={() => toggleTask(idx)}>
              <Checkbox value={isChecked} />
              <Text>{x.title}</Text>
            </Pressable>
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

  listItem: {

  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
});
