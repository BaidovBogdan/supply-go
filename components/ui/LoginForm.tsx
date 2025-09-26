import { Feather } from '@expo/vector-icons';
import { MotiText, MotiView } from 'moti';
import { useState } from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';

interface LoginFormProps {
  onLogin: (email: string, password: string) => void;
  onForgotPassword: () => void;
  onRegister: () => void;
}

export default function LoginForm({
  onLogin,
  onForgotPassword,
  onRegister,
}: LoginFormProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoginPressed, setIsLoginPressed] = useState(false);

  const handleLogin = () => {
    if (email.trim() && password.trim()) {
      setIsLoginPressed(true);
      setTimeout(() => {
        setIsLoginPressed(false);
        onLogin(email, password);
      }, 200);
    }
  };

  return (
    <MotiView
      className='flex-1 justify-center px-6'
      from={{ opacity: 0, translateY: 30 }}
      animate={{ opacity: 1, translateY: 0 }}
      transition={{ type: 'timing', duration: 600 }}
    >
      <MotiView
        className='bg-white rounded-3xl p-8 shadow-lg'
        from={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', damping: 20, stiffness: 300, delay: 200 }}
      >
        <MotiText
          className='text-3xl font-bold text-gray-800 text-center mb-8'
          from={{ translateY: -20, opacity: 0 }}
          animate={{ translateY: 0, opacity: 1 }}
          transition={{ type: 'timing', duration: 500, delay: 400 }}
        >
          Добро пожаловать!
        </MotiText>

        <MotiView
          className='mb-4'
          from={{ translateX: -20, opacity: 0 }}
          animate={{ translateX: 0, opacity: 1 }}
          transition={{ type: 'timing', duration: 500, delay: 500 }}
        >
          <Text className='text-gray-700 font-medium mb-2'>
            Email или логин
          </Text>
          <View className='bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 flex-row items-center'>
            <Feather
              name='mail'
              size={20}
              color='#6b7280'
              style={{ marginRight: 12 }}
            />
            <TextInput
              className='flex-1 text-base text-gray-800'
              placeholder='Введите email или логин'
              value={email}
              onChangeText={setEmail}
              keyboardType='email-address'
              autoCapitalize='none'
              placeholderTextColor='#9ca3af'
            />
          </View>
        </MotiView>

        <MotiView
          className='mb-6'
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
              placeholder='Введите пароль'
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

        <TouchableOpacity onPress={onForgotPassword} className='mb-6'>
          <Text className='text-blue-500 text-center font-medium'>
            Забыл пароль?
          </Text>
        </TouchableOpacity>

        <MotiView
          from={{ translateY: 20, opacity: 0 }}
          animate={{ translateY: 0, opacity: 1 }}
          transition={{ type: 'timing', duration: 500, delay: 700 }}
        >
          <TouchableOpacity
            onPress={handleLogin}
            activeOpacity={0.8}
            className='mb-4'
          >
            <MotiView
              className='bg-blue-500 rounded-xl py-4 px-6'
              animate={{
                scale: isLoginPressed ? 0.98 : 1,
                backgroundColor:
                  email.trim() && password.trim() ? '#3b82f6' : '#9ca3af',
              }}
              transition={{ type: 'spring', damping: 20, stiffness: 300 }}
            >
              <Text className='text-white text-lg font-bold text-center'>
                Продолжить
              </Text>
            </MotiView>
          </TouchableOpacity>

          <View className='flex-row items-center justify-center'>
            <Text className='text-gray-600'>Нет аккаунта? </Text>
            <TouchableOpacity onPress={onRegister}>
              <Text className='text-blue-500 font-bold'>Регистрация</Text>
            </TouchableOpacity>
          </View>
        </MotiView>
      </MotiView>
    </MotiView>
  );
}
