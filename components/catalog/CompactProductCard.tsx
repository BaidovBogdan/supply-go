import React from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import { ProductCardProps } from '../../types/product';

function CompactProductCardComponent({
  product,
  onAddToCart,
  onProductPress,
}: ProductCardProps) {
  return (
    <TouchableOpacity
      onPress={() => onProductPress(product)}
      className='bg-white rounded-lg shadow-sm p-3 mb-2'
    >
      <View className='relative'>
        <Image
          source={product.image}
          className='w-full h-20 rounded-lg mb-2'
          resizeMode='cover'
        />
        {product.discount && (
          <View className='absolute top-1 right-1 bg-red-500 px-1.5 py-0.5 rounded-full'>
            <Text className='text-white text-xs font-bold'>
              -{product.discount}%
            </Text>
          </View>
        )}
        {product.isPopular && (
          <View className='absolute top-1 left-1 bg-orange-500 px-1.5 py-0.5 rounded-full'>
            <Text className='text-white text-xs font-bold'>ХИТ</Text>
          </View>
        )}
      </View>

      <Text className='text-sm font-bold text-gray-900 mb-1 leading-tight'>
        {product.name}
      </Text>
      <Text className='text-xs text-gray-500 mb-1'>
        {product.additionalInfo}
      </Text>

      <View className='flex-row justify-between items-center'>
        <View className='flex-1 h-10 justify-center'>
          {product.originalPrice ? (
            <View>
              <Text className='text-xs text-gray-400 line-through leading-3'>
                {product.originalPrice}
              </Text>
              <Text className='text-sm font-bold text-red-600 leading-3 pt-1'>
                {product.price} сом
              </Text>
            </View>
          ) : (
            <Text className='text-sm font-bold text-blue-600'>
              {product.price} сом
            </Text>
          )}
        </View>
        <TouchableOpacity
          onPress={e => {
            e.stopPropagation();
            onAddToCart(product);
          }}
          className='bg-blue-500 w-6 h-6 rounded-full flex items-center justify-center'
        >
          <Text className='text-white text-sm font-bold'>+</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

export const CompactProductCard = React.memo(CompactProductCardComponent);
