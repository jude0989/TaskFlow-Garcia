import { View, Text, Image, Pressable, Alert } from 'react-native';
import { CartItem } from '@/types/products';

type CartListProps = {
  item: CartItem
  onIncrease: (id: number) => void
  onDecrease: (id: number) => void
  onRemove: (id: number) => void
}

const CartList = ({ item, onIncrease, onDecrease, onRemove }: CartListProps) => {

  const confirmRemove = () => {
    Alert.alert(
      'Remove Item',
      `Remove ${item.name} from cart?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Remove', style: 'destructive', onPress: () => onRemove(item.id) }
      ]
    )
  }

  return (
    <View className="bg-white rounded-2xl p-4 mb-3 shadow flex-row items-center">
      <Image
        source={item.image}
        className="w-20 h-20 rounded-xl"
        resizeMode="cover"
      />

      <View className="flex-1 ml-3">
        <Text className="text-gray-800 font-semibold text-base mb-1">{item.name}</Text>
        <Text className="text-gray-500 text-sm">₱{item.price}</Text>
        <Text className="text-blue-600 font-semibold text-sm mt-1">
          Subtotal: ₱{(item.price * item.cartQuantity).toLocaleString('en-PH', { minimumFractionDigits: 2 })}
        </Text>

        {/* Qty Controls + Remove */}
        <View className="flex-row items-center justify-between mt-3">
          <View className="flex-row items-center gap-3">
            <Pressable
              className="w-8 h-8 bg-gray-100 rounded-full items-center justify-center"
              onPress={() => onDecrease(item.id)}
            >
              <Text className="text-gray-700 font-bold text-base">−</Text>
            </Pressable>

            <Text className="text-gray-800 font-semibold text-base w-5 text-center">
              {item.cartQuantity}
            </Text>

            <Pressable
              className="w-8 h-8 bg-gray-100 rounded-full items-center justify-center"
              onPress={() => onIncrease(item.id)}
            >
              <Text className="text-gray-700 font-bold text-base">+</Text>
            </Pressable>
          </View>

          <Pressable
            className="bg-red-100 px-3 py-1.5 rounded-lg"
            onPress={confirmRemove}
          >
            <Text className="text-red-500 font-semibold text-sm">Remove</Text>
          </Pressable>
        </View>
      </View>
    </View>
  )
}

export default CartList