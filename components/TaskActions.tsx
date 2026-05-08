import { View, Text, Pressable } from "react-native";
import RemixIcon from "react-native-remix-icon";

type Props = {
  onMarkAll: () => void;
  onDeleteCompleted: () => void;
};

export default function TaskActions({ onMarkAll, onDeleteCompleted }: Props) {
  return (
    <View className="flex-row mx-4 mt-3 gap-x-2">
      <Pressable
        className="flex-1 flex-row items-center justify-center gap-x-1.5 border border-gray-200 rounded-xl py-2.5 active:opacity-60"
        onPress={onMarkAll}
      >
        <RemixIcon name="checkbox-multiple-line" size={15} color="#374151" />
        <Text className="text-xs font-semibold text-gray-700">Mark All Done</Text>
      </Pressable>

      <Pressable
        className="flex-1 flex-row items-center justify-center gap-x-1.5 border border-gray-200 rounded-xl py-2.5 active:opacity-60"
        onPress={onDeleteCompleted}
      >
        <RemixIcon name="delete-bin-line" size={15} color="#374151" />
        <Text className="text-xs font-semibold text-gray-700">Clear Done</Text>
      </Pressable>
    </View>
  );
}