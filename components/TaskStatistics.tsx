import { View, Text } from "react-native";

type Props = {
  total: number;
  completed: number;
  pending: number;
};

type StatItemProps = {
  label: string;
  value: number;
  valueColor: string;
  borderRight?: boolean;
};

function StatItem({ label, value, valueColor, borderRight }: StatItemProps) {
  return (
    <View
      className={`flex-1 items-center py-3 ${
        borderRight ? "border-r border-gray-100" : ""
      }`}
    >
      <Text className={`text-2xl font-bold ${valueColor}`}>{value}</Text>
      <Text className="text-xs text-gray-400 mt-0.5">{label}</Text>
    </View>
  );
}

export default function TaskStatistics({ total, completed, pending }: Props) {
  return (
    <View className="flex-row mx-4 my-3 bg-gray-50 rounded-xl border border-gray-100">
      <StatItem
        label="Total"
        value={total}
        valueColor="text-gray-800"
        borderRight
      />
      <StatItem
        label="Done"
        value={completed}
        valueColor="text-gray-800"
        borderRight
      />
      <StatItem label="Pending" value={pending} valueColor="text-gray-800" />
    </View>
  );
}
