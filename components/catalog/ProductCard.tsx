import React from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import { ProductCardProps } from '../../types/product';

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

function ProductCardComponent({
  product,
  onAddToCart,
  onProductPress,
}: ProductCardProps) {
  return (
    <TouchableOpacity
      onPress={() => onProductPress(product)}
      className='bg-white rounded-lg shadow-sm p-4 mb-4'
    >
      <View className='relative'>
        <Image
          source={product.image}
          className='w-full h-40 rounded-lg mb-3'
          resizeMode='cover'
        />
        {product.discount && (
          <View className='absolute top-2 right-2 bg-red-500 px-2 py-1 rounded-full'>
            <Text className='text-white text-xs font-bold'>
              -{product.discount}%
            </Text>
          </View>
        )}
        {product.isPopular && (
          <View className='absolute top-2 left-2 bg-orange-500 px-2 py-1 rounded-full'>
            <Text className='text-white text-xs font-bold'>ХИТ</Text>
          </View>
        )}
      </View>

      <Text className='text-lg font-bold text-gray-900 mb-1'>
        {product.name} ({product.additionalInfo})
      </Text>

      <View className='flex-row items-center mb-1'>
        <Text className='text-yellow-500 text-sm mr-1'>
          {renderStars(product.rating)}
        </Text>
        <Text className='text-gray-500 text-xs'>({product.reviewsCount})</Text>
      </View>

      <Text className='text-sm text-gray-600 mb-2'>{product.manufacturer}</Text>

      <View className='flex-row justify-between items-center'>
        <View className='flex-1'>
          {product.originalPrice ? (
            <View>
              <Text className='text-sm text-gray-400 line-through'>
                {product.originalPrice} сом
              </Text>
              <Text className='text-xl font-bold text-red-600'>
                {product.price} сом
              </Text>
            </View>
          ) : (
            <Text className='text-xl font-bold text-blue-600'>
              {product.price} сом
            </Text>
          )}
        </View>
        <TouchableOpacity
          onPress={e => {
            e.stopPropagation();
            onAddToCart(product);
          }}
          className='bg-blue-500 w-10 h-10 rounded-full flex items-center justify-center'
        >
          <Text className='text-white text-xl font-bold'>+</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

export const ProductCard = React.memo(ProductCardComponent);
