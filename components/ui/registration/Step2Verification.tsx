import { Feather } from '@expo/vector-icons';
import { MotiText, MotiView } from 'moti';
import { useState } from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';

interface Step2VerificationProps {
  onNext: (data: VerificationData) => void;
  goToNextStep: () => void;
  email: string;
  phone: string;
  goToPreviousStep: () => void;
}

export interface VerificationData {
  verificationType: 'email' | 'phone';
  verificationCode: string;
}

export default function Step2Verification({
  onNext,
  goToNextStep,
  email,
  phone,
  goToPreviousStep,
}: Step2VerificationProps) {
  const [verificationType, setVerificationType] = useState<'email' | 'phone'>(
    'email'
  );
  const [verificationCode, setVerificationCode] = useState('');
  const [isCodeSent, setIsCodeSent] = useState(false);
  const [isNextPressed, setIsNextPressed] = useState(false);

  const handleSendCode = () => {
    setIsCodeSent(true);
  };

  const handleNext = () => {
    if (isFormValid()) {
      setIsNextPressed(true);
      setTimeout(() => {
        setIsNextPressed(false);
        onNext({
          verificationType,
          verificationCode,
        });
        goToNextStep();
      }, 200);
    }
  };

  const isFormValid = () => {
    return verificationCode.trim().length >= 4;
  };

  const getContactInfo = () => {
    return verificationType === 'email' ? email : phone;
  };

  return (
    <View className='flex-1 px-4'>
      <MotiText
        className='text-2xl font-bold text-gray-800 text-center mb-2'
        from={{ translateY: -20, opacity: 0 }}
        animate={{ translateY: 0, opacity: 1 }}
        transition={{ type: 'timing', duration: 500 }}
      >
        Подтверждение аккаунта
      </MotiText>

      <Text className='text-gray-600 text-center mb-8'>
        Выберите способ получения кода подтверждения
      </Text>

      {!isCodeSent ? (
        <View className='space-y-4'>
          <MotiView
            from={{ translateY: 20, opacity: 0 }}
            animate={{ translateY: 0, opacity: 1 }}
            transition={{ type: 'timing', duration: 500, delay: 200 }}
          >
            <Text className='text-gray-700 font-medium mb-4'>
              Способ подтверждения:
            </Text>

            <TouchableOpacity
              onPress={() => setVerificationType('email')}
              className='mb-3'
            >
              <View
                className={`border-2 rounded-xl px-4 py-4 flex-row items-center ${
                  verificationType === 'email'
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 bg-gray-50'
                }`}
              >
                <View
                  className={`w-6 h-6 rounded-full border-2 mr-4 items-center justify-center ${
                    verificationType === 'email'
                      ? 'border-blue-500'
                      : 'border-gray-300'
                  }`}
                >
                  {verificationType === 'email' && (
                    <View className='w-3 h-3 rounded-full bg-blue-500' />
                  )}
                </View>
                <Feather
                  name='mail'
                  size={24}
                  color={verificationType === 'email' ? '#3b82f6' : '#6b7280'}
                  style={{ marginRight: 12 }}
                />
                <View className='flex-1'>
                  <Text
                    className={`font-medium ${
                      verificationType === 'email'
                        ? 'text-blue-600'
                        : 'text-gray-700'
                    }`}
                  >
                    Отправить на Email
                  </Text>
                  <Text className='text-gray-500 text-sm'>{email}</Text>
                </View>
              </View>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => setVerificationType('phone')}>
              <View
                className={`border-2 rounded-xl px-4 py-4 flex-row items-center ${
                  verificationType === 'phone'
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 bg-gray-50'
                }`}
              >
                <View
                  className={`w-6 h-6 rounded-full border-2 mr-4 items-center justify-center ${
                    verificationType === 'phone'
                      ? 'border-blue-500'
                      : 'border-gray-300'
                  }`}
                >
                  {verificationType === 'phone' && (
                    <View className='w-3 h-3 rounded-full bg-blue-500' />
                  )}
                </View>
                <Feather
                  name='phone'
                  size={24}
                  color={verificationType === 'phone' ? '#3b82f6' : '#6b7280'}
                  style={{ marginRight: 12 }}
                />
                <View className='flex-1'>
                  <Text
                    className={`font-medium ${
                      verificationType === 'phone'
                        ? 'text-blue-600'
                        : 'text-gray-700'
                    }`}
                  >
                    Отправить SMS
                  </Text>
                  <Text className='text-gray-500 text-sm'>{phone}</Text>
                </View>
              </View>
            </TouchableOpacity>
          </MotiView>

          <MotiView
            from={{ translateY: 20, opacity: 0 }}
            animate={{ translateY: 0, opacity: 1 }}
            transition={{ type: 'timing', duration: 500, delay: 400 }}
            className='mt-8'
          >
            <TouchableOpacity
              onPress={handleSendCode}
              className='bg-blue-500 rounded-xl py-4 px-6'
            >
              <Text className='text-white text-lg font-bold text-center'>
                Отправить код
              </Text>
            </TouchableOpacity>
          </MotiView>
        </View>
      ) : (
        <View className='space-y-6'>
          <MotiView
            from={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', damping: 20, stiffness: 300 }}
            className='items-center'
          >
            <View className='w-20 h-20 bg-blue-100 rounded-full items-center justify-center mb-4'>
              <Feather
                name={verificationType === 'email' ? 'mail' : 'phone'}
                size={32}
                color='#3b82f6'
              />
            </View>
            <Text className='text-lg font-semibold text-gray-800 text-center'>
              Код отправлен!
            </Text>
            <Text className='text-gray-600 text-center'>
              Код подтверждения отправлен на{'\n'}
              <Text className='font-medium'>{getContactInfo()}</Text>
            </Text>
          </MotiView>

          <MotiView
            from={{ translateY: 20, opacity: 0 }}
            animate={{ translateY: 0, opacity: 1 }}
            transition={{ type: 'timing', duration: 500, delay: 300 }}
          >
            <Text className='text-gray-700 font-medium mb-2'>
              Код подтверждения
            </Text>
            <View className='bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 flex-row items-center'>
              <Feather
                name='shield'
                size={20}
                color='#6b7280'
                style={{ marginRight: 12 }}
              />
              <TextInput
                className='flex-1 text-base text-gray-800 text-center'
                placeholder='Введите код'
                value={verificationCode}
                onChangeText={setVerificationCode}
                keyboardType='number-pad'
                maxLength={6}
                placeholderTextColor='#9ca3af'
              />
            </View>
          </MotiView>

          <MotiView
            from={{ translateY: 20, opacity: 0 }}
            animate={{ translateY: 0, opacity: 1 }}
            transition={{ type: 'timing', duration: 500, delay: 400 }}
            className='mt-3'
          >
            <View className='flex-row justify-center mb-6 gap-4'>
              <TouchableOpacity
                onPress={() => setIsCodeSent(false)}
                className='flex-1 border border-gray-300 rounded-xl py-3 px-4'
              >
                <Text className='text-gray-700 text-center font-medium'>
                  Изменить способ
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={handleSendCode}
                className='flex-1 border border-blue-500 rounded-xl py-3 px-4'
              >
                <Text className='text-blue-500 text-center font-medium'>
                  Отправить снова
                </Text>
              </TouchableOpacity>
            </View>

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
      )}
    </View>
  );
}
