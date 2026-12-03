import { Stack, useLocalSearchParams } from 'expo-router';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ProductCard } from '../../components/ProductCard';
import { categories } from '../../data/categories';
import { products, type Product } from '../../data/products';

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const category = categories.find((item) => item.id === id);
  const categoryProducts = products.filter((product) => product.categoryId === id);

  function handleAdd(product: Product) {
    Alert.alert(product.name, `${product.name} — cart is coming soon!`);
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['left', 'right', 'bottom']}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />
      {!category ? (
        <View style={styles.messageBox}>
          <Text style={styles.title}>Category not found</Text>
          <Text style={styles.messageText}>Go back and choose a category from Home or Explore.</Text>
        </View>
      ) : (
        <ScrollView contentContainerStyle={styles.content}>
          <Text style={styles.eyebrow}>CAMPUSSTORE COLLECTION</Text>
          <Text style={styles.title}>{category.name}</Text>
          <Text style={styles.count}>{categoryProducts.length} {categoryProducts.length === 1 ? 'item' : 'items'} to explore</Text>
          {categoryProducts.length === 0 ? (
            <View style={styles.messageBox}>
              <Text style={styles.messageText}>Products are coming next for this collection.</Text>
            </View>
          ) : (
            <View style={styles.grid}>
              {categoryProducts.map((product) => (
                <View key={product.id} style={styles.cardCell}>
                  <ProductCard product={product} onAdd={handleAdd} />
                </View>
              ))}
            </View>
          )}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F7F8F3' },
  content: { paddingHorizontal: 16, paddingTop: 23, paddingBottom: 24 },
  messageBox: { margin: 20, padding: 24, backgroundColor: '#E9F1E8', borderRadius: 18 },
  eyebrow: { color: '#2F7651', fontSize: 10, fontWeight: '800', letterSpacing: 1.5 },
  title: { color: '#17342D', fontSize: 28, fontWeight: '800', marginTop: 9 },
  count: { color: '#6D7E73', fontSize: 13, marginTop: 6, marginBottom: 21 },
  messageText: { color: '#587061', fontSize: 14, lineHeight: 21, marginTop: 10 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  cardCell: { width: '48%', marginBottom: 12 },
});
