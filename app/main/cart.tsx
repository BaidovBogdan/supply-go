import { ScrollView, Text, View } from 'react-native';

export default function CartScreen() {
  return (
    <ScrollView className='flex-1 bg-gray-50'>
      <View className='p-4'>
        <Text className='text-2xl font-bold text-gray-900 mb-4'>Корзина</Text>
        <View className='bg-white p-6 rounded-lg shadow-sm'>
          <Text className='text-gray-600 text-center'>Корзина пуста</Text>
        </View>
      </View>
    </ScrollView>
  );
}
