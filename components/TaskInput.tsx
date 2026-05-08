import { View, TextInput, Pressable } from "react-native";
import RemixIcon from "react-native-remix-icon";

type Props = {
  value: string;
  onChangeText: (text: string) => void;
  onAdd: () => void;
};

export default function TaskInput({ value, onChangeText, onAdd }: Props) {
  return (
    <View className="flex-row items-center mx-4 gap-x-2">
      <TextInput
        className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800"
        placeholder="Add a new task..."
        placeholderTextColor="#9CA3AF"
        value={value}
        onChangeText={onChangeText}
        onSubmitEditing={onAdd}
        returnKeyType="done"
      />
      <Pressable
        className="bg-gray-900 rounded-xl w-11 h-11 items-center justify-center active:opacity-70"
        onPress={onAdd}
      >
        {/* ri-add-line */}
        <RemixIcon name="add-line" size={20} color="#ffffff" />
      </Pressable>
    </View>
  );
}