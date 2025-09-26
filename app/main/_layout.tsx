import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

function MainHeader() {
  return (
    <View className='bg-white px-4 py-3 border-b border-gray-200'>
      <View className='flex-row items-center justify-between'>
        <View className='flex-row items-center'>
          <View className='w-10 h-10 bg-gray-400 rounded-full mr-3' />
          <Text className='text-lg font-semibold text-gray-900'>Bogdan</Text>
        </View>
        <TouchableOpacity>
          <Ionicons name='settings-outline' size={24} color='#374151' />
        </TouchableOpacity>
      </View>
    </View>
  );
}

export default function MainLayout() {
  return (
    <SafeAreaView className='flex-1 bg-white'>
      <MainHeader />
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarStyle: {
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            backgroundColor: 'white',
            borderTopWidth: 1,
            borderTopColor: '#e5e7eb',
            height: 50,
            paddingBottom: 4,
            paddingTop: 6,
          },
          tabBarLabelStyle: {
            fontSize: 12,
            fontWeight: '400',
          },
          tabBarActiveTintColor: '#3b82f6',
          tabBarInactiveTintColor: '#6b7280',
        }}
      >
        <Tabs.Screen
          name='catalog'
          options={{
            title: 'Каталог',
            tabBarIcon: ({ color, focused }) => (
              <Ionicons
                name={focused ? 'grid' : 'grid-outline'}
                size={24}
                color={color}
              />
            ),
          }}
        />
        <Tabs.Screen
          name='cart'
          options={{
            title: 'Корзина',
            tabBarIcon: ({ color, focused }) => (
              <Ionicons
                name={focused ? 'basket' : 'basket-outline'}
                size={24}
                color={color}
              />
            ),
          }}
        />
        <Tabs.Screen
          name='notifications'
          options={{
            title: 'Уведомления',
            tabBarIcon: ({ color, focused }) => (
              <Ionicons
                name={focused ? 'notifications' : 'notifications-outline'}
                size={24}
                color={color}
              />
            ),
          }}
        />
        <Tabs.Screen
          name='profile'
          options={{
            title: 'Профиль',
            tabBarIcon: ({ color, focused }) => (
              <Ionicons
                name={focused ? 'person' : 'person-outline'}
                size={24}
                color={color}
              />
            ),
          }}
        />
        <Tabs.Screen
          name='index'
          options={{
            href: null,
          }}
        />
      </Tabs>
    </SafeAreaView>
  );
}
