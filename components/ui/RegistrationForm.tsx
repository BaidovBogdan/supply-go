import { useState } from 'react';
import { Alert, Text, TouchableOpacity, View } from 'react-native';
import { ProgressStep, ProgressSteps } from 'react-native-progress-steps';
import Step1PersonalInfo, {
  PersonalInfoData,
} from './registration/Step1PersonalInfo';
import Step2Verification, {
  VerificationData,
} from './registration/Step2Verification';
import Step3BusinessInfo, {
  BusinessInfoData,
} from './registration/Step3BusinessInfo';
import Step4Documents, { DocumentsData } from './registration/Step4Documents';

interface RegistrationFormProps {
  selectedRole: 'store' | 'warehouse';
  onRegister: (registrationData: RegistrationData) => void;
  onBackToLogin?: () => void;
}

export interface RegistrationData {
  personalInfo: PersonalInfoData;
  verification: VerificationData;
  businessInfo: BusinessInfoData;
  documents: DocumentsData;
}

export default function RegistrationForm({
  selectedRole,
  onRegister,
  onBackToLogin,
}: RegistrationFormProps) {
  const [activeStep, setActiveStep] = useState(0);
  const [personalInfo, setPersonalInfo] = useState<PersonalInfoData | null>(
    null
  );
  const [verification, setVerification] = useState<VerificationData | null>(
    null
  );
  const [businessInfo, setBusinessInfo] = useState<BusinessInfoData | null>(
    null
  );

  const goToNextStep = () => setActiveStep(prev => prev + 1);
  const goToPreviousStep = () => setActiveStep(prev => prev - 1);
  const handleStep1Complete = (data: PersonalInfoData) => {
    setPersonalInfo(data);
  };

  const handleStep2Complete = (data: VerificationData) => {
    setVerification(data);
  };

  const handleStep3Complete = (data: BusinessInfoData) => {
    setBusinessInfo(data);
  };

  const handleStep4Complete = (data: DocumentsData) => {
    if (personalInfo && verification && businessInfo) {
      const registrationData: RegistrationData = {
        personalInfo,
        verification,
        businessInfo,
        documents: data,
      };

      Alert.alert(
        'Регистрация завершена!',
        `Добро пожаловать, ${personalInfo.firstName} ${personalInfo.lastName}!\nТип бизнеса: ${
          selectedRole === 'store' ? 'Магазин' : 'Склад'
        }`,
        [{ text: 'OK', onPress: () => onRegister(registrationData) }]
      );
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: 'white' }}>
      <ProgressSteps
        activeStep={activeStep}
        activeStepIconBorderColor='#3b82f6'
        activeLabelColor='#3b82f6'
        activeStepNumColor='white'
        activeStepIconColor='#3b82f6'
        completedStepIconColor='#10b981'
        completedProgressBarColor='#10b981'
        completedCheckColor='white'
        disabledStepIconColor='#d1d5db'
        labelColor='#6b7280'
        progressBarColor='#3b82f6'
        marginBottom={40}
        topOffset={20}
      >
        <ProgressStep label='Личные данные' removeBtnRow>
          <Step1PersonalInfo
            onNext={handleStep1Complete}
            goToNextStep={goToNextStep}
            selectedRole={selectedRole}
            goToPreviousStep={goToPreviousStep}
          />
        </ProgressStep>

        <ProgressStep label='Код подтверждения' removeBtnRow>
          <Step2Verification
            onNext={handleStep2Complete}
            goToNextStep={goToNextStep}
            email={personalInfo?.email || ''}
            phone={personalInfo?.phone || ''}
            goToPreviousStep={goToPreviousStep}
          />
        </ProgressStep>

        <ProgressStep label='О бизнесе' removeBtnRow>
          <Step3BusinessInfo
            onNext={handleStep3Complete}
            goToNextStep={goToNextStep}
            businessType={selectedRole}
            goToPreviousStep={goToPreviousStep}
          />
        </ProgressStep>

        <ProgressStep label='Документы' removeBtnRow>
          <Step4Documents
            onComplete={handleStep4Complete}
            businessType={selectedRole}
            goToNextStep={goToNextStep}
            goToPreviousStep={goToPreviousStep}
          />
        </ProgressStep>
      </ProgressSteps>

      {onBackToLogin && activeStep !== 3 && (
        <View className='absolute bottom-8 left-0 right-0 items-center px-6 z-0'>
          <TouchableOpacity onPress={onBackToLogin}>
            <Text className='text-gray-500 text-sm'>
              У меня уже есть аккаунт
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}
