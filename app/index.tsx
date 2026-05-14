import { View, Text, Pressable, ScrollView } from 'react-native';
import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

import ProductCard from '@/components/ProductCard';
import CartList from '@/components/CartItem';

import { products } from '@/data/products';
import { Product, CartItem } from '@/types/products';

const storage = 'cart_storage'

const Index = () => {

  const productList = products
  const [cart, setCart] = useState<CartItem[]>([])
  const [showCart, setShowCart] = useState(false)

  useEffect(() => {
    const loadCart = async () => {
      try {
        const data = await AsyncStorage.getItem(storage)
        if (data) setCart(JSON.parse(data))
      } catch (err) {
        console.log('error loading cart:', err)
      }
    }
    loadCart()
  }, [])

  const saveCart = async (updatedCart: CartItem[]) => {
    await AsyncStorage.setItem(storage, JSON.stringify(updatedCart))
  }

  const addToCart = async (item: Product) => {
    let updatedCart = [...cart]
    let found = false

    for (let i = 0; i < updatedCart.length; i++) {
      if (updatedCart[i].id === item.id) {
        found = true
        updatedCart[i].cartQuantity = updatedCart[i].cartQuantity + 1
        break
      }
    }

    if (!found) {
      updatedCart.push({ ...item, cartQuantity: 1 })
    }

    setCart(updatedCart)
    await saveCart(updatedCart)
  }

  const increaseQuantity = async (id: number) => {
    let updatedCart = [...cart]

    for (let i = 0; i < updatedCart.length; i++) {
      if (updatedCart[i].id === id) {
        updatedCart[i].cartQuantity = updatedCart[i].cartQuantity + 1
        break
      }
    }

    setCart(updatedCart)
    await saveCart(updatedCart)
  }

  const decreaseQuantity = async (id: number) => {
    let updatedCart = [...cart]

    for (let i = 0; i < updatedCart.length; i++) {
      if (updatedCart[i].id === id) {
        updatedCart[i].cartQuantity = updatedCart[i].cartQuantity - 1
        break
      }
    }

    let finalCart = []
    for (let i = 0; i < updatedCart.length; i++) {
      if (updatedCart[i].cartQuantity > 0) {
        finalCart.push(updatedCart[i])
      }
    }

    setCart(finalCart)
    await saveCart(finalCart)
  }

  const removeFromCart = async (id: number) => {
    let updatedCart = []
    for (let i = 0; i < cart.length; i++) {
      if (cart[i].id !== id) {
        updatedCart.push({ ...cart[i] })
      }
    }

    setCart(updatedCart)
    await saveCart(updatedCart)
  }

  let total = 0
  let totalQuantity = 0
  for (let i = 0; i < cart.length; i++) {
    total += cart[i].price * cart[i].cartQuantity
    totalQuantity += cart[i].cartQuantity
  }

  return (
    <ScrollView className="flex-1 bg-gray-100">
      <View className="px-4 pt-14 pb-6">

        {/* Header */}
        <View className="flex-row justify-between items-center mb-6">
          <Text className="text-2xl font-bold text-gray-800">
            {showCart ? 'My Cart' : 'Products'}
          </Text>
          <Pressable
            className="bg-blue-500 px-4 py-2 rounded-full"
            onPress={() => setShowCart(!showCart)}
          >
            <Text className="text-white font-semibold">
              {showCart ? '← Back' : `Cart (${totalQuantity})`}
            </Text>
          </Pressable>
        </View>

        {/* Product List */}
        {!showCart && (
          <View className="flex-row flex-wrap">
            {productList.length === 0 ? (
              <Text className="text-center text-gray-500 mt-10">No products available</Text>
            ) : (
              productList.map((item: Product) => (
                <ProductCard
                  key={item.id}
                  item={item}
                  onAddToCart={addToCart}
                />
              ))
            )}
          </View>
        )}

        {/* Cart */}
        {showCart && (
          <View className="gap-3">
            {cart.length === 0 ? (
              <Text className="text-center text-gray-500 mt-10">Your cart is empty</Text>
            ) : (
              <>
                {cart.map((item: CartItem) => (
                  <CartList
                    key={item.id}
                    item={item}
                    onIncrease={increaseQuantity}
                    onDecrease={decreaseQuantity}
                    onRemove={removeFromCart}
                  />
                ))}

                {/* Summary */}
                <View className="bg-white rounded-xl p-4 border border-gray-200 mt-2">
                  <View className="flex-row justify-between mb-2">
                    <Text className="text-gray-600">Total Items</Text>
                    <Text className="font-semibold text-gray-800">{totalQuantity}</Text>
                  </View>
                  <View className="flex-row justify-between">
                    <Text className="text-gray-800 font-bold text-lg">Grand Total</Text>
                    <Text className="text-blue-600 font-bold text-lg">₱{total.toLocaleString('en-PH', { minimumFractionDigits: 2 })}</Text>
                  </View>
                </View>
              </>
            )}
          </View>
        )}

      </View>
    </ScrollView>
  )
}

export default Index