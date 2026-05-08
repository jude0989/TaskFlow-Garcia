import { View, Text, Pressable } from "react-native";
import RemixIcon from "react-native-remix-icon";

type Props = {
  task: {
    id: number;
    text: string;
    completed: boolean;
  };
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
};

export default function TaskItem({ task, onToggle, onDelete }: Props) {
  return (
    <View
      className={`flex-row items-center gap-x-3 px-3 py-3 rounded-xl border ${
        task.completed
          ? "bg-gray-50 border-gray-100"
          : "bg-white border-gray-200"
      }`}
    >
      <Pressable
        className="active:opacity-60"
        onPress={() => onToggle(task.id)}
      >
        {task.completed ? (
          <RemixIcon name="checkbox-circle-fill" size={22} color="#111827" />
        ) : (
          <RemixIcon
            name="checkbox-blank-circle-line"
            size={22}
            color="#D1D5DB"
          />
        )}
      </Pressable>

      <Text
        className={`flex-1 text-sm leading-snug ${
          task.completed
            ? "line-through text-gray-400"
            : "text-gray-800 font-medium"
        }`}
        numberOfLines={2}
      >
        {task.text}
      </Text>

      <Pressable
        className="p-1 active:opacity-60"
        onPress={() => onDelete(task.id)}
      >
        <RemixIcon name="delete-bin-5-line" size={18} color="#9CA3AF" />
      </Pressable>
    </View>
  );
}
