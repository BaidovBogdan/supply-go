import LoginForm from '@/components/ui/LoginForm';
import RegistrationForm, {
  RegistrationData,
} from '@/components/ui/RegistrationForm';
import RoleSelection from '@/components/ui/RoleSelection';
import { router } from 'expo-router';
import { useState } from 'react';
import { Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type ScreenState = 'login' | 'role-selection' | 'registration';
type UserRole = 'store' | 'warehouse';

export default function HomeScreen() {
  const [currentScreen, setCurrentScreen] = useState<ScreenState>('login');
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);

  const handleLogin = (email: string, password: string) => {
    router.push('./main');
  };

  const handleForgotPassword = () => {
    Alert.alert(
      'Восстановление пароля',
      'Функция восстановления пароля будет доступна в следующей версии',
      [{ text: 'OK' }]
    );
  };

  const handleGoToRegister = () => {
    setCurrentScreen('role-selection');
  };

  const handleRoleSelect = (role: UserRole) => {
    setSelectedRole(role);
    setCurrentScreen('registration');
  };

  const handleRegister = (registrationData: RegistrationData) => {
    setCurrentScreen('login');
    setSelectedRole(null);
  };

  const handleBackToLogin = () => {
    setCurrentScreen('login');
    setSelectedRole(null);
  };

  const renderCurrentScreen = () => {
    switch (currentScreen) {
      case 'login':
        return (
          <LoginForm
            onLogin={handleLogin}
            onForgotPassword={handleForgotPassword}
            onRegister={handleGoToRegister}
          />
        );
      case 'role-selection':
        return (
          <RoleSelection
            onRoleSelect={handleRoleSelect}
            onBackToLogin={handleBackToLogin}
          />
        );
      case 'registration':
        return selectedRole ? (
          <RegistrationForm
            selectedRole={selectedRole}
            onRegister={handleRegister}
            onBackToLogin={handleBackToLogin}
          />
        ) : null;
      default:
        return null;
    }
  };

  return (
    <SafeAreaView className='flex-1 bg-white'>
      {renderCurrentScreen()}
    </SafeAreaView>
  );
}
