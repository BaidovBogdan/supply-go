import { Feather } from '@expo/vector-icons';
import { MotiText, MotiView } from 'moti';
import { useCallback, useState } from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';

interface Step1PersonalInfoProps {
  onNext: (data: PersonalInfoData) => void;
  goToNextStep: () => void;
  selectedRole: 'store' | 'warehouse';
  goToPreviousStep: () => void;
}

export interface PersonalInfoData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
}

export default function Step1PersonalInfo({
  onNext,
  goToNextStep,
  selectedRole,
  goToPreviousStep,
}: Step1PersonalInfoProps) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isNextPressed, setIsNextPressed] = useState(false);

  const isFormValid = useCallback(() => {
    return (
      firstName.trim() &&
      lastName.trim() &&
      email.trim() &&
      phone.trim() &&
      password.trim() &&
      password === confirmPassword &&
      password.length >= 6 &&
      email.includes('@')
    );
  }, [firstName, lastName, email, phone, password, confirmPassword]);

  return (
    <View className='flex-1 px-4'>
      <MotiText
        className='text-2xl font-bold text-gray-800 text-center mb-6'
        from={{ translateY: -20, opacity: 0 }}
        animate={{ translateY: 0, opacity: 1 }}
        transition={{ type: 'timing', duration: 500 }}
      >
        Личная информация
      </MotiText>

      <View className='space-y-4'>
        <MotiView
          from={{ translateX: -20, opacity: 0 }}
          animate={{ translateX: 0, opacity: 1 }}
          transition={{ type: 'timing', duration: 500, delay: 200 }}
        >
          <Text className='text-gray-700 font-medium mb-2'>Имя</Text>
          <View className='bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 flex-row items-center'>
            <Feather
              name='user'
              size={20}
              color='#6b7280'
              style={{ marginRight: 12 }}
            />
            <TextInput
              className='flex-1 text-base text-gray-800'
              placeholder='Введите имя'
              value={firstName}
              onChangeText={setFirstName}
              placeholderTextColor='#9ca3af'
            />
          </View>
        </MotiView>

        <MotiView
          from={{ translateX: -20, opacity: 0 }}
          animate={{ translateX: 0, opacity: 1 }}
          transition={{ type: 'timing', duration: 500, delay: 300 }}
        >
          <Text className='text-gray-700 font-medium mb-2'>Фамилия</Text>
          <View className='bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 flex-row items-center'>
            <Feather
              name='user'
              size={20}
              color='#6b7280'
              style={{ marginRight: 12 }}
            />
            <TextInput
              className='flex-1 text-base text-gray-800'
              placeholder='Введите фамилию'
              value={lastName}
              onChangeText={setLastName}
              placeholderTextColor='#9ca3af'
            />
          </View>
        </MotiView>

        <MotiView
          from={{ translateX: -20, opacity: 0 }}
          animate={{ translateX: 0, opacity: 1 }}
          transition={{ type: 'timing', duration: 500, delay: 400 }}
        >
          <Text className='text-gray-700 font-medium mb-2'>Email</Text>
          <View className='bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 flex-row items-center'>
            <Feather
              name='mail'
              size={20}
              color='#6b7280'
              style={{ marginRight: 12 }}
            />
            <TextInput
              className='flex-1 text-base text-gray-800'
              placeholder='example@mail.com'
              value={email}
              onChangeText={setEmail}
              keyboardType='email-address'
              autoCapitalize='none'
              placeholderTextColor='#9ca3af'
            />
          </View>
        </MotiView>

        <MotiView
          from={{ translateX: -20, opacity: 0 }}
          animate={{ translateX: 0, opacity: 1 }}
          transition={{ type: 'timing', duration: 500, delay: 500 }}
        >
          <Text className='text-gray-700 font-medium mb-2'>Номер телефона</Text>
          <View className='bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 flex-row items-center'>
            <Feather
              name='phone'
              size={20}
              color='#6b7280'
              style={{ marginRight: 12 }}
            />
            <TextInput
              className='flex-1 text-base text-gray-800'
              placeholder='+7 (___) ___-__-__'
              value={phone}
              onChangeText={setPhone}
              keyboardType='phone-pad'
              placeholderTextColor='#9ca3af'
            />
          </View>
        </MotiView>

        <MotiView
          from={{ translateX: -20, opacity: 0 }}
          animate={{ translateX: 0, opacity: 1 }}
          transition={{ type: 'timing', duration: 500, delay: 600 }}
        >
          <Text className='text-gray-700 font-medium mb-2'>Пароль</Text>
          <View className='bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 flex-row items-center'>
            <Feather
              name='lock'
              size={20}
              color='#6b7280'
              style={{ marginRight: 12 }}
            />
            <TextInput
              className='flex-1 text-base text-gray-800'
              placeholder='Минимум 6 символов'
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
              placeholderTextColor='#9ca3af'
            />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
              <Feather
                name={showPassword ? 'eye-off' : 'eye'}
                size={20}
                color='#6b7280'
              />
            </TouchableOpacity>
          </View>
        </MotiView>

        <MotiView
          from={{ translateX: -20, opacity: 0 }}
          animate={{ translateX: 0, opacity: 1 }}
          transition={{ type: 'timing', duration: 500, delay: 700 }}
        >
          <Text className='text-gray-700 font-medium mb-2'>
            Подтвердите пароль
          </Text>
          <View className='bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 flex-row items-center'>
            <Feather
              name='lock'
              size={20}
              color='#6b7280'
              style={{ marginRight: 12 }}
            />
            <TextInput
              className='flex-1 text-base text-gray-800'
              placeholder='Повторите пароль'
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              secureTextEntry={!showConfirmPassword}
              placeholderTextColor='#9ca3af'
            />
            <TouchableOpacity
              onPress={() => setShowConfirmPassword(!showConfirmPassword)}
            >
              <Feather
                name={showConfirmPassword ? 'eye-off' : 'eye'}
                size={20}
                color='#6b7280'
              />
            </TouchableOpacity>
          </View>
          {password && confirmPassword && password !== confirmPassword && (
            <Text className='text-red-500 text-sm mt-1'>
              Пароли не совпадают
            </Text>
          )}
        </MotiView>

        <MotiView
          from={{ translateY: 20, opacity: 0 }}
          animate={{ translateY: 0, opacity: 1 }}
          transition={{ type: 'timing', duration: 500, delay: 800 }}
          className='mt-6'
        >
          <TouchableOpacity
            onPress={() => {
              if (isFormValid()) {
                onNext({
                  firstName,
                  lastName,
                  email,
                  phone,
                  password,
                  confirmPassword,
                });
                goToNextStep();
              }
            }}
            activeOpacity={0.8}
            disabled={!isFormValid()}
            className='mb-4'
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
