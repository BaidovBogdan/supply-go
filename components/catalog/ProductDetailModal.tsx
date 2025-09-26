import React from 'react';
import {
  Image,
  Modal,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { ProductDetailModalProps } from '../../types/product';

function renderStars(rating: number): string {
  const stars = [];
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 !== 0;

  for (let i = 0; i < fullStars; i++) {
    stars.push('★');
  }
  if (hasHalfStar) {
    stars.push('☆');
  }

  return stars.join('').padEnd(5, '☆');
}

export function ProductDetailModal({
  product,
  visible,
  onClose,
}: ProductDetailModalProps) {
  if (!product) return null;

  return (
    <Modal
      visible={visible}
      animationType='slide'
      presentationStyle='pageSheet'
    >
      <View className='flex-1 bg-white'>
        <View className='flex-row justify-between items-center py-4 px-6 border-b border-gray-200 mt-2'>
          <Text className='text-xl font-bold'>Детали товара</Text>
          <TouchableOpacity onPress={onClose}>
            <Text className='text-lg text-blue-500'>Закрыть</Text>
          </TouchableOpacity>
        </View>

        <ScrollView className='flex-1 p-4'>
          <Image
            source={product.image}
            className='w-full h-64 rounded-lg mb-4'
            resizeMode='cover'
          />

          <View className='flex-row justify-between items-start mb-3'>
            <View className='flex-1'>
              <Text className='text-2xl font-bold text-gray-900 mb-1'>
                {product.name}
              </Text>
              <Text className='text-lg text-gray-600 mb-2'>
                {product.additionalInfo}
              </Text>
            </View>
            {product.discount && (
              <View className='bg-red-500 px-3 py-1 rounded-full'>
                <Text className='text-white font-bold'>
                  -{product.discount}%
                </Text>
              </View>
            )}
          </View>

          <View className='flex-row items-center mb-4'>
            <Text className='text-yellow-500 text-lg mr-2'>
              {renderStars(product.rating)}
            </Text>
            <Text className='text-gray-600'>
              {product.rating} ({product.reviewsCount} отзывов)
            </Text>
          </View>

          <View className='bg-gray-50 p-4 rounded-lg mb-4'>
            {product.originalPrice ? (
              <View>
                <Text className='text-lg text-gray-400 line-through mb-1'>
                  {product.originalPrice} сом
                </Text>
                <Text className='text-3xl font-bold text-red-600'>
                  {product.price} сом
                </Text>
              </View>
            ) : (
              <Text className='text-3xl font-bold text-blue-600'>
                {product.price} сом
              </Text>
            )}
          </View>

          <View className='mb-4'>
            <Text className='text-lg font-bold mb-2'>Производитель</Text>
            <Text className='text-gray-700'>{product.manufacturer}</Text>
          </View>

          <View className='mb-4'>
            <Text className='text-lg font-bold mb-2'>Описание</Text>
            <Text className='text-gray-700 leading-6'>
              {product.description}
            </Text>
          </View>

          <View className='mb-4'>
            <Text className='text-lg font-bold mb-2'>Характеристики</Text>
            <View className='bg-gray-50 p-3 rounded-lg'>
              <Text className='text-gray-700 mb-1'>Вес: {product.weight}</Text>
              <Text className='text-gray-700 mb-1'>
                Срок годности: {product.expiryDate}
              </Text>
              <Text className='text-gray-700'>Штрихкод: {product.barcode}</Text>
            </View>
          </View>

          {product.ingredients && (
            <View className='mb-4'>
              <Text className='text-lg font-bold mb-2'>Состав</Text>
              <Text className='text-gray-700 leading-6'>
                {product.ingredients}
              </Text>
            </View>
          )}

          {product.nutritionalInfo && (
            <View className='mb-6'>
              <Text className='text-lg font-bold mb-2'>Пищевая ценность</Text>
              <Text className='text-gray-700'>{product.nutritionalInfo}</Text>
            </View>
          )}
        </ScrollView>

        {/* Фиксированный нижний бар с кнопкой */}
        <View className='bg-white border-t border-gray-200 p-4 mb-6'>
          <TouchableOpacity className='bg-blue-500 py-4 rounded-lg'>
            <Text className='text-white text-center text-lg font-bold'>
              Добавить в корзину
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}
