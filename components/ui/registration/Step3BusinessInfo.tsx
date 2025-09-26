import { Feather } from '@expo/vector-icons';
import { MotiText, MotiView } from 'moti';
import { useState } from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';

interface Step3BusinessInfoProps {
  onNext: (data: BusinessInfoData) => void;
  businessType: 'store' | 'warehouse';
  goToNextStep: () => void;
  goToPreviousStep: () => void;
}

export interface BusinessInfoData {
  businessName: string;
  address: string;
  additionalInfo: string;
}

export default function Step3BusinessInfo({
  onNext,
  businessType,
  goToNextStep,
  goToPreviousStep,
}: Step3BusinessInfoProps) {
  const [businessName, setBusinessName] = useState('');
  const [address, setAddress] = useState('');
  const [additionalInfo, setAdditionalInfo] = useState('');
  const [isNextPressed, setIsNextPressed] = useState(false);

  const isFormValid = () => {
    return businessName.trim() && address.trim();
  };

  const getBusinessLabel = () => {
    return businessType === 'store' ? 'магазина' : 'склада';
  };

  const getBusinessIcon = () => {
    return businessType === 'store' ? 'shopping-bag' : 'package';
  };

  const handleNext = () => {
    if (isFormValid()) {
      setIsNextPressed(true);
      setTimeout(() => {
        setIsNextPressed(false);
        onNext({
          businessName,
          address,
          additionalInfo,
        });
        goToNextStep();
      }, 200);
    }
  };

  return (
    <View className='flex-1 px-4'>
      <MotiText
        className='text-2xl font-bold text-gray-800 text-center mb-2'
        from={{ translateY: -20, opacity: 0 }}
        animate={{ translateY: 0, opacity: 1 }}
        transition={{ type: 'timing', duration: 500 }}
      >
        Информация о {getBusinessLabel()}
      </MotiText>

      <Text className='text-gray-600 text-center mb-8'>
        Расскажите нам о вашем бизнесе
      </Text>

      <View className='space-y-6'>
        <MotiView
          from={{ translateX: -20, opacity: 0 }}
          animate={{ translateX: 0, opacity: 1 }}
          transition={{ type: 'timing', duration: 500, delay: 200 }}
        >
          <Text className='text-gray-700 font-medium mb-2'>
            Название {getBusinessLabel()}
          </Text>
          <View className='bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 flex-row items-center'>
            <Feather
              name={getBusinessIcon()}
              size={20}
              color='#6b7280'
              style={{ marginRight: 12 }}
            />
            <TextInput
              className='flex-1 text-base text-gray-800'
              placeholder={`Введите название ${getBusinessLabel()}`}
              value={businessName}
              onChangeText={setBusinessName}
              placeholderTextColor='#9ca3af'
            />
          </View>
        </MotiView>

        <MotiView
          from={{ translateX: -20, opacity: 0 }}
          animate={{ translateX: 0, opacity: 1 }}
          transition={{ type: 'timing', duration: 500, delay: 300 }}
        >
          <Text className='text-gray-700 font-medium mb-2'>Адрес</Text>
          <View className='bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 flex-row items-start'>
            <Feather
              name='map-pin'
              size={20}
              color='#6b7280'
              style={{ marginRight: 12, marginTop: 2 }}
            />
            <TextInput
              className='flex-1 text-base text-gray-800'
              placeholder='Введите полный адрес'
              value={address}
              onChangeText={setAddress}
              multiline
              numberOfLines={3}
              placeholderTextColor='#9ca3af'
              textAlignVertical='top'
            />
          </View>
        </MotiView>

        <MotiView
          from={{ translateX: -20, opacity: 0 }}
          animate={{ translateX: 0, opacity: 1 }}
          transition={{ type: 'timing', duration: 500, delay: 400 }}
        >
          <Text className='text-gray-700 font-medium mb-2'>
            Дополнительная информация
            <Text className='text-gray-500 font-normal'> (необязательно)</Text>
          </Text>
          <View className='bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 flex-row items-start'>
            <Feather
              name='info'
              size={20}
              color='#6b7280'
              style={{ marginRight: 12, marginTop: 2 }}
            />
            <TextInput
              className='flex-1 text-base text-gray-800'
              placeholder='Режим работы, особенности, контакты...'
              value={additionalInfo}
              onChangeText={setAdditionalInfo}
              multiline
              numberOfLines={4}
              placeholderTextColor='#9ca3af'
              textAlignVertical='top'
            />
          </View>
        </MotiView>

        <MotiView
          from={{ translateY: 20, opacity: 0 }}
          animate={{ translateY: 0, opacity: 1 }}
          transition={{ type: 'timing', duration: 500, delay: 500 }}
          className='bg-blue-50 border border-blue-200 rounded-xl p-4 mb-4 mt-2'
        >
          <View className='flex-row items-start'>
            <Feather
              name='info'
              size={20}
              color='#3b82f6'
              style={{ marginRight: 4 }}
            />
            <Text className='text-blue-700 text-sm leading-5 pr-1'>
              Эта информация поможет клиентам найти вас и узнать о ваших
              услугах. Вы сможете изменить эти данные в настройках профиля.
            </Text>
          </View>
        </MotiView>

        <MotiView
          from={{ translateY: 20, opacity: 0 }}
          animate={{ translateY: 0, opacity: 1 }}
          transition={{ type: 'timing', duration: 500, delay: 600 }}
        >
          <TouchableOpacity
            onPress={handleNext}
            activeOpacity={0.8}
            disabled={!isFormValid()}
          >
            <MotiView
              className='rounded-xl py-4 px-6'
              animate={{
                scale: isNextPressed ? 0.98 : 1,
                backgroundColor: isFormValid() ? '#3b82f6' : '#9ca3af',
              }}
              transition={{ type: 'spring', damping: 20, stiffness: 300 }}
            >
              <Text className='text-white text-lg font-bold text-center'>
                Продолжить
              </Text>
            </MotiView>
          </TouchableOpacity>
        </MotiView>
      </View>
    </View>
  );
}
