import { useState, useEffect } from "react";
import { ScrollView, Alert, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import AsyncStorage from "@react-native-async-storage/async-storage";

import TaskStatistics from "../components/TaskStatistics";
import TaskActions from "../components/TaskActions";
import TaskInput from "../components/TaskInput";
import TaskItem from "../components/TaskItems";
import EmptyState from "../components/EmptyState";

type Task = {
  id: number;
  text: string;
  completed: boolean;
};

const STORAGE_KEY = "taskflow_tasks";

export default function Index() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [inputText, setInputText] = useState("");

  useEffect(() => {
    loadTasks();
  }, []);

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  const loadTasks = async () => {
    try {
      const stored = await AsyncStorage.getItem(STORAGE_KEY);
      if (stored !== null) {
        setTasks(JSON.parse(stored));
      }
    } catch (error) {
      console.log("Error loading tasks:", error);
    }
  };

  const saveTasks = async (tasksToSave: Task[]) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(tasksToSave));
    } catch (error) {
      console.log("Error saving tasks:", error);
    }
  };

  const addTask = () => {
    const trimmed = inputText.trim();
    if (!trimmed) {
      Alert.alert("Oops!", "Please enter a task before adding.");
      return;
    }
    const newTask: Task = {
      id: tasks.length,
      text: trimmed,
      completed: false,
    };
    setTasks([...tasks, newTask]);
    setInputText("");
  };

  const toggleTask = (id: number) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id: number) => {
    Alert.alert(
      "Delete Task",
      "Are you sure you want to delete this task?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => setTasks(tasks.filter((task) => task.id !== id)),
        },
      ],
      { cancelable: true }
    );
  };

  const markAllComplete = () => {
    if (tasks.length === 0) return;
    setTasks(tasks.map((task) => ({ ...task, completed: true })));
  };

  const deleteAllCompleted = () => {
    const completedCount = tasks.filter((t) => t.completed).length;
    if (completedCount === 0) {
      Alert.alert("Nothing to delete", "No completed tasks found.");
      return;
    }
    Alert.alert(
      "Delete Completed",
      `Delete all ${completedCount} completed task(s)?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => setTasks(tasks.filter((task) => !task.completed)),
        },
      ],
      { cancelable: true }
    );
  };

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.completed).length;
  const pendingTasks = totalTasks - completedTasks;

  return (
    <SafeAreaView className="flex-1 bg-white">

      <TaskStatistics
        total={totalTasks}
        completed={completedTasks}
        pending={pendingTasks}
      />

      <TaskInput
        value={inputText}
        onChangeText={setInputText}
        onAdd={addTask}
      />

      <TaskActions
        onMarkAll={markAllComplete}
        onDeleteCompleted={deleteAllCompleted}
      />

      <View className="h-px bg-gray-100 mx-4 mt-2" />

      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingHorizontal: 16, paddingVertical: 12, gap: 8 }}
        showsVerticalScrollIndicator={false}
      >
        {tasks.length === 0 ? (
          <EmptyState />
        ) : (
          tasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={toggleTask}
              onDelete={deleteTask}
            />
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}