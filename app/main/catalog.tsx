import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  FlatList,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { CompactProductCard } from '../../components/catalog/CompactProductCard';
import { ProductCard } from '../../components/catalog/ProductCard';
import { ProductDetailModal } from '../../components/catalog/ProductDetailModal';
import { CATEGORIES, PRODUCTS, SORT_OPTIONS } from '../../data/products';
import { Product } from '../../types/product';

export default function CatalogScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedSearchQuery, setDebouncedSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Все');
  const [sortOption, setSortOption] = useState('name');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [modalVisible, setModalVisible] = useState(false);

  // Дебаунс для поиска
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchQuery(searchQuery);
    }, 300); // 300мс задержка

    return () => clearTimeout(timer);
  }, [searchQuery]);

  const filteredAndSortedProducts = useMemo(() => {
    let filtered = PRODUCTS;

    if (debouncedSearchQuery.trim()) {
      filtered = filtered.filter(
        product =>
          product.name
            .toLowerCase()
            .includes(debouncedSearchQuery.toLowerCase()) ||
          product.manufacturer
            .toLowerCase()
            .includes(debouncedSearchQuery.toLowerCase())
      );
    }

    if (selectedCategory !== 'Все') {
      filtered = filtered.filter(
        product => product.category === selectedCategory
      );
    }

    return filtered.sort((a, b) => {
      switch (sortOption) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'price_asc':
          return a.price - b.price;
        case 'price_desc':
          return b.price - a.price;
        default:
          return 0;
      }
    });
  }, [debouncedSearchQuery, selectedCategory, sortOption]);

  const popularProducts = useMemo(() => {
    return PRODUCTS.filter(product => product.isPopular);
  }, []);

  const handleAddToCart = useCallback((product: Product) => {
    console.log('Добавлен в корзину:', product.name);
  }, []);

  const handleProductPress = useCallback((product: Product) => {
    setSelectedProduct(product);
    setModalVisible(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setModalVisible(false);
    setSelectedProduct(null);
  }, []);

  const clearFilters = useCallback(() => {
    setSearchQuery('');
    setDebouncedSearchQuery('');
    setSelectedCategory('Все');
    setSortOption('name');
  }, []);

  const renderProduct = useCallback(
    ({ item }: { item: Product }) => (
      <View className='px-4'>
        <ProductCard
          product={item}
          onAddToCart={handleAddToCart}
          onProductPress={handleProductPress}
        />
      </View>
    ),
    [handleAddToCart, handleProductPress]
  );

  const headerComponent = useMemo(
    () => (
      <View className='p-4'>
        {popularProducts.length > 0 && (
          <View className='mb-6'>
            <Text className='text-xl font-bold text-gray-900 mb-3'>
              Часто покупаемые
            </Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {popularProducts.map(product => (
                <View key={`popular-${product.id}`} className='w-32 mr-3 pl-1'>
                  <CompactProductCard
                    product={product}
                    onAddToCart={handleAddToCart}
                    onProductPress={handleProductPress}
                  />
                </View>
              ))}
            </ScrollView>
          </View>
        )}

        <View className='relative mb-4'>
          <TextInput
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder='Поиск товаров...'
            placeholderTextColor='#9CA3AF'
            className='bg-white rounded-lg pl-10 pr-4 py-3 border border-gray-200'
          />
          <View className='absolute left-3 top-2'>
            <Text className='text-gray-400 text-lg'>🔍</Text>
          </View>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          className='mb-4'
        >
          {CATEGORIES.map(category => (
            <TouchableOpacity
              key={category}
              onPress={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full mr-3 ${
                selectedCategory === category
                  ? 'bg-blue-500'
                  : 'bg-white border border-gray-200'
              }`}
            >
              <Text
                className={`${
                  selectedCategory === category ? 'text-white' : 'text-gray-700'
                }`}
              >
                {category}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          className='mb-6'
        >
          {SORT_OPTIONS.map(option => (
            <TouchableOpacity
              key={option.value}
              onPress={() => setSortOption(option.value)}
              className={`px-4 py-2 rounded-full mr-3 ${
                sortOption === option.value
                  ? 'bg-green-500'
                  : 'bg-white border border-gray-200'
              }`}
            >
              <Text
                className={`${
                  sortOption === option.value ? 'text-white' : 'text-gray-700'
                }`}
              >
                {option.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <Text className='text-lg font-bold text-gray-900 mb-3'>
          Все товары ({filteredAndSortedProducts.length})
        </Text>
      </View>
    ),
    [
      popularProducts,
      handleAddToCart,
      handleProductPress,
      searchQuery,
      selectedCategory,
      sortOption,
      filteredAndSortedProducts.length,
    ]
  );

  const renderEmptyComponent = useCallback(
    () => (
      <View className='bg-white rounded-lg p-8 items-center mx-4'>
        <Text className='text-gray-500 text-center text-lg mb-4'>
          Продукты не найдены
        </Text>
        <Text className='text-gray-400 text-center mb-6'>
          Попробуйте изменить параметры поиска или фильтры
        </Text>
        <TouchableOpacity
          onPress={clearFilters}
          className='bg-blue-500 px-6 py-3 rounded-lg'
        >
          <Text className='text-white font-medium'>Очистить фильтры</Text>
        </TouchableOpacity>
      </View>
    ),
    [clearFilters]
  );

  const keyExtractor = useCallback((item: Product) => item.id, []);

  const getItemLayout = useCallback(
    (data: any, index: number) => ({
      length: 200, // примерная высота карточки
      offset: 200 * index,
      index,
    }),
    []
  );

  const contentContainerStyle = useMemo(() => ({ paddingBottom: 42 }), []);

  return (
    <>
      <View className='flex-1 bg-gray-50'>
        <FlatList
          data={filteredAndSortedProducts}
          renderItem={renderProduct}
          keyExtractor={keyExtractor}
          ListHeaderComponent={headerComponent}
          ListEmptyComponent={renderEmptyComponent}
          contentContainerStyle={contentContainerStyle}
          showsVerticalScrollIndicator={false}
          initialNumToRender={10}
          maxToRenderPerBatch={10}
          windowSize={10}
          removeClippedSubviews={true}
          getItemLayout={getItemLayout}
        />
      </View>

      <ProductDetailModal
        product={selectedProduct}
        visible={modalVisible}
        onClose={handleCloseModal}
      />
    </>
  );
}
