import { Feather } from '@expo/vector-icons';
import { MotiText, MotiView } from 'moti';
import { useState } from 'react';
import { Alert, Text, TouchableOpacity, View } from 'react-native';

interface Step4DocumentsProps {
  onComplete: (data: DocumentsData) => void;
  goToNextStep: () => void;
  businessType: 'store' | 'warehouse';
  goToPreviousStep: () => void;
}

export interface DocumentsData {
  documents: DocumentItem[];
}

interface DocumentItem {
  id: string;
  name: string;
  type: 'business_license' | 'tax_certificate' | 'identity' | 'other';
  uploaded: boolean;
}

export default function Step4Documents({
  onComplete,
  businessType,
  goToNextStep,
  goToPreviousStep,
}: Step4DocumentsProps) {
  const [documents, setDocuments] = useState<DocumentItem[]>([
    {
      id: '1',
      name: 'Свидетельство о регистрации',
      type: 'business_license',
      uploaded: false,
    },
    {
      id: '2',
      name: 'Справка о налогах',
      type: 'tax_certificate',
      uploaded: false,
    },
    {
      id: '3',
      name: 'Документ удостоверяющий личность',
      type: 'identity',
      uploaded: false,
    },
  ]);

  const handleDocumentUpload = (documentId: string) => {
    Alert.alert(
      'Загрузка документа',
      'Функция загрузки документов будет доступна в следующей версии',
      [
        {
          text: 'Пропустить',
          onPress: () => {
            setDocuments(prev =>
              prev.map(doc =>
                doc.id === documentId ? { ...doc, uploaded: true } : doc
              )
            );
          },
        },
        { text: 'OK' },
      ]
    );
  };

  const handleSkipDocuments = () => {
    Alert.alert(
      'Пропустить загрузку документов?',
      'Вы сможете загрузить документы позже в настройках профиля',
      [
        {
          text: 'Пропустить',
          onPress: () => onComplete({ documents }),
        },
        { text: 'Отмена' },
      ]
    );
  };

  const handleComplete = () => {
    onComplete({ documents });
    goToNextStep();
  };

  const getBusinessLabel = () => {
    return businessType === 'store' ? 'магазина' : 'склада';
  };

  const uploadedCount = documents.filter(doc => doc.uploaded).length;
  const totalCount = documents.length;

  return (
    <View className='flex-1 px-4'>
      <MotiText
        className='text-2xl font-bold text-gray-800 text-center mb-2'
        from={{ translateY: -20, opacity: 0 }}
        animate={{ translateY: 0, opacity: 1 }}
        transition={{ type: 'timing', duration: 500 }}
      >
        Документы
      </MotiText>

      <Text className='text-gray-600 text-center mb-8'>
        Загрузите необходимые документы для подтверждения {getBusinessLabel()}
      </Text>

      <MotiView
        from={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', damping: 20, stiffness: 300, delay: 200 }}
        className='bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6'
      >
        <View className='flex-row items-center mb-2'>
          <Feather
            name='upload'
            size={20}
            color='#3b82f6'
            style={{ marginRight: 8 }}
          />
          <Text className='text-blue-700 font-semibold'>
            Прогресс загрузки: {uploadedCount}/{totalCount}
          </Text>
        </View>
        <View className='bg-blue-200 rounded-full h-2 mb-2'>
          <View
            className='bg-blue-500 h-2 rounded-full'
            style={{ width: `${(uploadedCount / totalCount) * 100}%` }}
          />
        </View>
        <Text className='text-blue-600 text-sm'>
          {uploadedCount === totalCount
            ? 'Все документы загружены!'
            : `Осталось загрузить: ${totalCount - uploadedCount}`}
        </Text>
      </MotiView>

      <View className='gap-4 mb-8'>
        {documents.map((document, index) => (
          <MotiView
            key={document.id}
            from={{ translateX: -20, opacity: 0 }}
            animate={{ translateX: 0, opacity: 1 }}
            transition={{
              type: 'timing',
              duration: 500,
              delay: 300 + index * 100,
            }}
          >
            <View
              className={`border-2 rounded-xl p-4 ${
                document.uploaded
                  ? 'border-green-300 bg-green-50'
                  : 'border-gray-200 bg-gray-50'
              }`}
            >
              <View className='flex-row items-center justify-between mb-2'>
                <View className='flex-row items-center flex-1'>
                  <Feather
                    name={document.uploaded ? 'check-circle' : 'file-text'}
                    size={24}
                    color={document.uploaded ? '#22c55e' : '#6b7280'}
                    style={{ marginRight: 12 }}
                  />
                  <Text
                    className={`font-medium ${
                      document.uploaded ? 'text-green-700' : 'text-gray-700'
                    }`}
                  >
                    {document.name}
                  </Text>
                </View>
                {document.uploaded && (
                  <Feather name='check' size={20} color='#22c55e' />
                )}
              </View>

              {!document.uploaded ? (
                <TouchableOpacity
                  onPress={() => handleDocumentUpload(document.id)}
                  className='bg-blue-500 rounded-lg py-2 px-4 self-start'
                >
                  <View className='flex-row items-center'>
                    <Feather
                      name='upload'
                      size={16}
                      color='white'
                      style={{ marginRight: 6 }}
                    />
                    <Text className='text-white font-medium'>Загрузить</Text>
                  </View>
                </TouchableOpacity>
              ) : (
                <Text className='text-green-600 text-sm'>
                  ✓ Документ загружен
                </Text>
              )}
            </View>
          </MotiView>
        ))}
      </View>

      <MotiView
        from={{ translateY: 20, opacity: 0 }}
        animate={{ translateY: 0, opacity: 1 }}
        transition={{ type: 'timing', duration: 500, delay: 700 }}
        className='gap-3'
      >
        {uploadedCount === totalCount ? (
          <TouchableOpacity
            onPress={handleComplete}
            className='bg-green-500 rounded-xl py-4 px-6'
          >
            <Text className='text-white text-lg font-bold text-center'>
              Завершить регистрацию
            </Text>
          </TouchableOpacity>
        ) : (
          <>
            <TouchableOpacity
              onPress={handleComplete}
              className='bg-blue-500 rounded-xl py-4 px-6'
            >
              <Text className='text-white text-lg font-bold text-center'>
                Продолжить с загруженными
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={handleSkipDocuments}
              className='border border-gray-300 rounded-xl py-3 px-6'
            >
              <Text className='text-gray-700 text-center font-medium'>
                Пропустить пока
              </Text>
            </TouchableOpacity>
          </>
        )}
      </MotiView>

      <MotiView
        from={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ type: 'timing', duration: 500, delay: 800 }}
        className='mt-4 bg-gray-50 border border-gray-200 rounded-xl p-4'
      >
        <View className='flex-row items-start'>
          <Feather
            name='info'
            size={16}
            color='#6b7280'
            style={{ marginRight: 8, marginTop: 2 }}
          />
          <Text className='text-gray-600 text-sm leading-5'>
            Все документы надежно защищены и используются только для проверки.
            Вы можете загрузить недостающие документы позже в настройках
            профиля.
          </Text>
        </View>
      </MotiView>
    </View>
  );
}
