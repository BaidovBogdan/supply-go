import SwipeHint from '@/components/ui/SwipeLeft';
import { Feather } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { MotiText, MotiView } from 'moti';
import { useEffect, useState } from 'react';
import {
  Dimensions,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const { width, height } = Dimensions.get('window');

interface RoleSelectionProps {
  onRoleSelect: (role: 'store' | 'warehouse') => void;
  showTitle?: boolean;
  onBackToLogin?: () => void;
}

export default function RoleSelection({
  onRoleSelect,
  showTitle = true,
  onBackToLogin,
}: RoleSelectionProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showSwipeHint, setShowSwipeHint] = useState(false);
  const [buttonPressed, setButtonPressed] = useState<number | null>(null);

  const handleScroll = (event: any) => {
    const scrollPosition = event.nativeEvent.contentOffset.x;
    const index = Math.round(scrollPosition / (width * 0.95));
    setCurrentIndex(index);
  };

  const handleButtonPress = (buttonIndex: number) => {
    setButtonPressed(buttonIndex);
    const role = buttonIndex === 0 ? 'store' : 'warehouse';

    setTimeout(() => {
      setButtonPressed(null);
      onRoleSelect(role);
    }, 800);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSwipeHint(true);

      const hideTimer = setTimeout(() => {
        setShowSwipeHint(false);
      }, 3100);

      return () => clearTimeout(hideTimer);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <MotiView
      className='flex-1'
      from={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ type: 'timing', duration: 600 }}
    >
      {showTitle && (
        <MotiText
          className='text-4xl font-bold text-gray-800 text-center'
          from={{ translateY: -50, opacity: 0 }}
          animate={{ translateY: 0, opacity: 1 }}
          transition={{ type: 'timing', duration: 800, delay: 200 }}
        >
          Выбери свою роль
        </MotiText>
      )}

      <View className='items-center justify-center'>
        <Image
          source={require('@/assets/images/arrowBottom.gif')}
          style={{ width: 50, height: 50 }}
          contentFit='contain'
        />
      </View>

      <MotiView className='flex-1'>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          snapToInterval={width * 0.95}
          decelerationRate='fast'
          contentContainerStyle={{ paddingHorizontal: width * 0.025 }}
          className='flex-1'
          onScroll={handleScroll}
          scrollEventThrottle={16}
        >
          <View
            style={{ width: width * 0.9, marginHorizontal: width * 0.025 }}
            className='items-center justify-center'
          >
            <MotiView
              className='bg-white rounded-3xl p-6 shadow-lg items-center'
              from={{ translateX: -80, opacity: 0 }}
              animate={{
                translateX: 0,
                opacity: 1,
                borderColor: currentIndex === 0 ? '#3b82f6' : '#e5e7eb',
                shadowColor: currentIndex === 0 ? '#3b82f6' : '#00000010',
              }}
              transition={{
                type: 'timing',
                duration: 300,
                delay: 500,
              }}
              style={{
                width: '100%',
                height: height * 0.7,
                borderWidth: 2,
              }}
            >
              <Image
                source={require('@/assets/images/Store.png')}
                style={{
                  width: width * 0.8,
                  height: height * 0.45,
                  borderRadius: 16,
                  marginBottom: 16,
                }}
              />

              <TouchableOpacity
                onPress={() => handleButtonPress(0)}
                activeOpacity={0.8}
                className='mb-1'
              >
                <MotiView
                  className='rounded-2xl px-8 py-2 shadow-md'
                  animate={{
                    backgroundColor: currentIndex === 0 ? '#3b82f6' : '#abd0f5',
                    borderColor: currentIndex === 0 ? '#3b82f6' : '#e5e7eb',
                    scale: buttonPressed === 0 ? 0.95 : 1,
                  }}
                  transition={{
                    type: 'spring',
                    damping: 20,
                    stiffness: 300,
                  }}
                  style={{ borderWidth: 2 }}
                >
                  <MotiText
                    className='text-xl font-bold text-center'
                    style={{
                      color: currentIndex === 0 ? '#ffffff' : '#3b82f6',
                    }}
                  >
                    У меня свой магазин!
                  </MotiText>
                </MotiView>
              </TouchableOpacity>

              <MotiView
                className='rounded-xl p-4 mt-1'
                from={{ translateY: 30, opacity: 0 }}
                animate={{
                  translateY: 0,
                  opacity: 1,
                  backgroundColor: currentIndex === 0 ? '#f8fafc' : '#f9fafb',
                  borderColor: currentIndex === 0 ? '#3b82f6' : '#e5e7eb',
                }}
                transition={{ type: 'timing', duration: 300, delay: 500 }}
                style={{ borderWidth: 1 }}
              >
                <MotiView className='flex-row items-center mb-3'>
                  <Feather
                    name='smartphone'
                    size={20}
                    color={currentIndex === 0 ? '#3b82f6' : '#6b7280'}
                    style={{ marginRight: 12 }}
                  />
                  <Text
                    style={{ color: '#1D1D1FE5' }}
                    className='text-sm font-medium'
                  >
                    Просмотр товаров и каталога
                  </Text>
                </MotiView>

                <MotiView className='flex-row items-center mb-3'>
                  <Feather
                    name='shopping-cart'
                    size={20}
                    color={currentIndex === 0 ? '#3b82f6' : '#6b7280'}
                    style={{ marginRight: 12 }}
                  />
                  <Text
                    style={{ color: '#1D1D1FE5' }}
                    className='text-sm font-medium'
                  >
                    Оформление заказов
                  </Text>
                </MotiView>

                <MotiView className='flex-row items-center'>
                  <Feather
                    name='package'
                    size={20}
                    color={currentIndex === 0 ? '#3b82f6' : '#6b7280'}
                    style={{ marginRight: 12 }}
                  />
                  <Text
                    style={{ color: '#1D1D1FE5' }}
                    className='text-sm font-medium'
                  >
                    Отслеживание доставки
                  </Text>
                </MotiView>
              </MotiView>
            </MotiView>
          </View>

          <View
            style={{ width: width * 0.9, marginHorizontal: width * 0.025 }}
            className='items-center justify-center'
          >
            <MotiView
              className='bg-white rounded-3xl p-6 shadow-lg items-center'
              from={{ translateX: 80, opacity: 0 }}
              animate={{
                translateX: 0,
                opacity: 1,
                borderColor: currentIndex === 1 ? '#3b82f6' : '#e5e7eb',
                shadowColor: currentIndex === 1 ? '#3b82f6' : '#00000010',
              }}
              transition={{
                type: 'timing',
                duration: 300,
                delay: 500,
              }}
              style={{
                width: '100%',
                height: height * 0.7,
                borderWidth: 2,
              }}
            >
              <Image
                source={require('@/assets/images/Warehouse.png')}
                style={{
                  width: width * 0.8,
                  height: height * 0.45,
                  borderRadius: 16,
                  marginBottom: 16,
                }}
              />

              <TouchableOpacity
                onPress={() => handleButtonPress(1)}
                activeOpacity={0.8}
                className='mb-1'
              >
                <MotiView
                  className='rounded-2xl px-6 py-2 shadow-md'
                  animate={{
                    backgroundColor: currentIndex === 1 ? '#3b82f6' : '#abd0f5',
                    borderColor: currentIndex === 1 ? '#3b82f6' : '#e5e7eb',
                    scale: buttonPressed === 1 ? 0.95 : 1,
                  }}
                  transition={{
                    type: 'spring',
                    damping: 20,
                    stiffness: 300,
                  }}
                  style={{ borderWidth: 2 }}
                >
                  <MotiText
                    className='text-xl font-bold text-center'
                    style={{
                      color: currentIndex === 1 ? '#ffffff' : '#3b82f6',
                    }}
                  >
                    У меня свой склад!
                  </MotiText>
                </MotiView>
              </TouchableOpacity>

              <MotiView
                className='rounded-xl p-4 mt-1'
                from={{ translateY: 30, opacity: 0 }}
                animate={{
                  translateY: 0,
                  opacity: 1,
                  backgroundColor: currentIndex === 1 ? '#f8fafc' : '#f9fafb',
                  borderColor: currentIndex === 1 ? '#3b82f6' : '#e5e7eb',
                }}
                transition={{ type: 'timing', duration: 300, delay: 500 }}
                style={{ borderWidth: 1 }}
              >
                <MotiView className='flex-row items-center mb-3'>
                  <Feather
                    name='download'
                    size={20}
                    color={currentIndex === 1 ? '#3b82f6' : '#6b7280'}
                    style={{ marginRight: 12 }}
                  />
                  <Text
                    style={{ color: '#1D1D1FE5' }}
                    className='text-sm font-medium'
                  >
                    Приём товаров на склад
                  </Text>
                </MotiView>

                <MotiView className='flex-row items-center mb-3'>
                  <Feather
                    name='bar-chart'
                    size={20}
                    color={currentIndex === 1 ? '#3b82f6' : '#6b7280'}
                    style={{ marginRight: 12 }}
                  />
                  <Text
                    style={{ color: '#1D1D1FE5' }}
                    className='text-sm font-medium'
                  >
                    Управление остатками
                  </Text>
                </MotiView>

                <MotiView className='flex-row items-center'>
                  <Feather
                    name='upload'
                    size={20}
                    color={currentIndex === 1 ? '#3b82f6' : '#6b7280'}
                    style={{ marginRight: 12 }}
                  />
                  <Text
                    style={{ color: '#1D1D1FE5' }}
                    className='text-sm font-medium'
                  >
                    Отгрузка заказов
                  </Text>
                </MotiView>
              </MotiView>
            </MotiView>
          </View>
        </ScrollView>

        <MotiView
          className='pb-8 pt-4 items-center'
          from={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ type: 'timing', duration: 800, delay: 1800 }}
        >
          <View className='flex-row justify-center items-center mb-4'>
            {[0, 1].map(index => (
              <MotiView
                key={index}
                className='rounded-full mx-2'
                animate={{
                  scale: currentIndex === index ? 1.2 : 1,
                  opacity: currentIndex === index ? 1 : 0.6,
                  backgroundColor:
                    currentIndex === index ? '#3b82f6' : '#d1d5db',
                }}
                transition={{
                  type: 'spring',
                  damping: 20,
                  stiffness: 300,
                }}
                style={{
                  width: 10,
                  height: 10,
                }}
              />
            ))}
          </View>

          {onBackToLogin && (
            <TouchableOpacity onPress={onBackToLogin}>
              <Text className='text-gray-500 text-sm'>
                У меня уже есть аккаунт
              </Text>
            </TouchableOpacity>
          )}
        </MotiView>
      </MotiView>

      {showSwipeHint && (
        <MotiView
          className='absolute inset-0 z-50 flex-1 justify-center items-center'
          from={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ type: 'timing', duration: 500 }}
          style={{
            backgroundColor: 'rgba(0, 0, 0, 0.3)',
          }}
        >
          <MotiView
            from={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ type: 'spring', damping: 20, stiffness: 300 }}
          >
            <SwipeHint />
          </MotiView>
        </MotiView>
      )}
    </MotiView>
  );
}
