import React from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import { useCart } from '../../contexts/CartContext';
import { ProductCardProps } from '../../types/product';

function CompactProductCardComponent({
  product,
  onAddToCart,
  onProductPress,
}: ProductCardProps) {
  const { addItem, updateQuantity, getItemQuantity } = useCart();
  const quantity = getItemQuantity(product.id);

  const handleAddToCart = () => {
    if (quantity === 0) {
      addItem(product);
    } else {
      updateQuantity(product.id, quantity + 1);
    }
    onAddToCart(product);
  };

  const handleDecrease = (e: any) => {
    e.stopPropagation();
    if (quantity > 1) {
      updateQuantity(product.id, quantity - 1);
    } else {
      updateQuantity(product.id, 0);
    }
  };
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
        {quantity === 0 ? (
          <TouchableOpacity
            onPress={e => {
              e.stopPropagation();
              handleAddToCart();
            }}
            className='bg-blue-500 w-6 h-6 rounded-full flex items-center justify-center'
          >
            <Text className='text-white text-sm font-bold'>+</Text>
          </TouchableOpacity>
        ) : (
          <View className='flex-row items-center'>
            <TouchableOpacity
              onPress={handleDecrease}
              className='bg-gray-200 w-5 h-5 rounded-full flex items-center justify-center'
            >
              <Text className='text-gray-600 text-xs font-bold'>-</Text>
            </TouchableOpacity>
            <Text className='mx-1 text-xs font-bold text-gray-900 min-w-[12px] text-center'>
              {quantity}
            </Text>
            <TouchableOpacity
              onPress={e => {
                e.stopPropagation();
                handleAddToCart();
              }}
              className='bg-blue-500 w-5 h-5 rounded-full flex items-center justify-center'
            >
              <Text className='text-white text-xs font-bold'>+</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
}

export const CompactProductCard = React.memo(CompactProductCardComponent);
