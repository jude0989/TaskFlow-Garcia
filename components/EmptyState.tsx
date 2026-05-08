import { View, Text } from "react-native";
import RemixIcon from "react-native-remix-icon";

export default function EmptyState() {
  return (
    <View className="flex-1 items-center justify-center pt-24 px-8">
      <RemixIcon name="clipboard-line" size={48} color="#D1D5DB" />
      <Text className="text-gray-800 text-lg font-bold mt-4 mb-1">
        No tasks yet
      </Text>
      <Text className="text-gray-400 text-sm text-center leading-relaxed">
        Add your first task above to get started
      </Text>
    </View>
  );
}
