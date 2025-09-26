import React from 'react';
import {
  FlatList,
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { CartItem, useCart } from '../../contexts/CartContext';

export default function CartScreen() {
  const { state, updateQuantity, removeItem, clearCart } = useCart();

  const handleDecrease = (item: CartItem) => {
    if (item.quantity > 1) {
      updateQuantity(item.id, item.quantity - 1);
    } else {
      removeItem(item.id);
    }
  };

  const handleIncrease = (item: CartItem) => {
    updateQuantity(item.id, item.quantity + 1);
  };

  const renderCartItem = ({ item }: { item: CartItem }) => (
    <View className='bg-white rounded-lg shadow-sm p-4 mb-3 mx-4'>
      <View className='flex-row items-center'>
        <Image
          source={item.image}
          className='w-16 h-16 rounded-lg mr-4'
          resizeMode='cover'
        />

        <View className='flex-1'>
          <Text className='text-base font-bold text-gray-900 mb-1'>
            {item.name} ({item.additionalInfo})
          </Text>
          <Text className='text-sm text-gray-600 mb-2'>
            {item.manufacturer}
          </Text>

          <View className='flex-row justify-between items-center'>
            <View>
              {item.originalPrice ? (
                <View>
                  <Text className='text-sm text-gray-400 line-through'>
                    {item.originalPrice} сом
                  </Text>
                  <Text className='text-lg font-bold text-red-600'>
                    {item.price} сом
                  </Text>
                </View>
              ) : (
                <Text className='text-lg font-bold text-blue-600'>
                  {item.price} сом
                </Text>
              )}
            </View>

            <View className='flex-row items-center'>
              <TouchableOpacity
                onPress={() => handleDecrease(item)}
                className='bg-gray-200 w-8 h-8 rounded-full flex items-center justify-center'
              >
                <Text className='text-gray-600 text-lg font-bold'>-</Text>
              </TouchableOpacity>

              <Text className='mx-3 text-lg font-bold text-gray-900 min-w-[20px] text-center'>
                {item.quantity}
              </Text>

              <TouchableOpacity
                onPress={() => handleIncrease(item)}
                className='bg-blue-500 w-8 h-8 rounded-full flex items-center justify-center'
              >
                <Text className='text-white text-lg font-bold'>+</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        <TouchableOpacity
          onPress={() => removeItem(item.id)}
          className='ml-3 p-2'
        >
          <Text className='text-red-500 text-lg'>🗑️</Text>
        </TouchableOpacity>
      </View>

      <View className='mt-3 pt-3 border-t border-gray-100'>
        <Text className='text-right text-base font-bold text-gray-900'>
          Итого: {(item.price * item.quantity).toLocaleString()} сом
        </Text>
      </View>
    </View>
  );

  const EmptyCartComponent = () => (
    <View className='bg-white p-8 rounded-lg shadow-sm mx-4 items-center'>
      <Text className='text-6xl mb-4'>🛒</Text>
      <Text className='text-xl font-bold text-gray-900 mb-2'>
        Корзина пуста
      </Text>
      <Text className='text-gray-600 text-center'>
        Добавьте товары из каталога, чтобы они появились здесь
      </Text>
    </View>
  );

  return (
    <View className='flex-1 bg-gray-50'>
      <View className='p-4 bg-white border-b border-gray-200'>
        <View className='flex-row justify-between items-center'>
          <Text className='text-2xl font-bold text-gray-900'>Корзина</Text>
          {state.items.length > 0 && (
            <TouchableOpacity
              onPress={clearCart}
              className='bg-red-100 px-3 py-1 rounded-lg'
            >
              <Text className='text-red-600 font-medium'>Очистить</Text>
            </TouchableOpacity>
          )}
        </View>

        {state.items.length > 0 && (
          <View className='mt-2'>
            <Text className='text-gray-600'>
              Товаров: {state.totalItems} • Сумма:{' '}
              {state.totalPrice.toLocaleString()} сом
            </Text>
          </View>
        )}
      </View>

      {state.items.length === 0 ? (
        <ScrollView
          className='flex-1'
          contentContainerStyle={{ paddingTop: 50 }}
        >
          <EmptyCartComponent />
        </ScrollView>
      ) : (
        <>
          <FlatList
            data={state.items}
            renderItem={renderCartItem}
            keyExtractor={item => item.id}
            contentContainerStyle={{
              paddingTop: 16,
              paddingBottom: 180,
              flexGrow: 1,
            }}
            showsVerticalScrollIndicator={true}
          />

          <View className='absolute bottom-12 left-0 right-0 bg-white p-4 border-t border-gray-200'>
            <View className='flex-row justify-between items-center mb-3'>
              <Text className='text-lg font-bold text-gray-900'>
                Общая сумма:
              </Text>
              <Text className='text-xl font-bold text-blue-600'>
                {state.totalPrice.toLocaleString()} сом
              </Text>
            </View>

            <TouchableOpacity className='bg-blue-500 py-4 rounded-lg'>
              <Text className='text-white text-center text-lg font-bold'>
                Оформить заказ
              </Text>
            </TouchableOpacity>
          </View>
        </>
      )}
    </View>
  );
}
