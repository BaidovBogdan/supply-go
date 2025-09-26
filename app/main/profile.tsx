import { Ionicons } from '@expo/vector-icons';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';

export default function ProfileScreen() {
  return (
    <ScrollView className='flex-1 bg-gray-50'>
      <View className='p-4'>
        <Text className='text-2xl font-bold text-gray-900 mb-4'>
          Мой профиль
        </Text>

        <View className='bg-white rounded-lg shadow-sm mb-4'>
          <View className='p-4 border-b border-gray-200'>
            <View className='flex-row items-center'>
              <View className='w-16 h-16 bg-gray-400 rounded-full mr-4' />
              <View>
                <Text className='text-lg font-semibold text-gray-900'>
                  Bogdan
                </Text>
                <Text className='text-gray-600'>bogdan@example.com</Text>
              </View>
            </View>
          </View>

          <TouchableOpacity className='flex-row items-center p-4 border-b border-gray-200'>
            <Ionicons name='person-outline' size={20} color='#6b7280' />
            <Text className='ml-3 text-gray-900'>Личные данные</Text>
            <Ionicons
              name='chevron-forward'
              size={16}
              color='#9ca3af'
              className='ml-auto'
            />
          </TouchableOpacity>

          <TouchableOpacity className='flex-row items-center p-4 border-b border-gray-200'>
            <Ionicons name='lock-closed-outline' size={20} color='#6b7280' />
            <Text className='ml-3 text-gray-900'>Безопасность</Text>
            <Ionicons
              name='chevron-forward'
              size={16}
              color='#9ca3af'
              className='ml-auto'
            />
          </TouchableOpacity>

          <TouchableOpacity className='flex-row items-center p-4'>
            <Ionicons name='log-out-outline' size={20} color='#ef4444' />
            <Text className='ml-3 text-red-500'>Выйти</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}
