import { Alert, FlatList, StyleSheet, Text, View } from 'react-native';
import { Stack, useLocalSearchParams } from 'expo-router';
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
          <Text style={styles.messageTitle}>Category not found</Text>
          <Text style={styles.messageText}>This collection is unavailable. Go back and choose a category from Home or Explore.</Text>
        </View>
      ) : (
        <FlatList
          data={categoryProducts}
          renderItem={({ item }) => <ProductCard product={item} onAdd={handleAdd} />}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.listContent}
          ListHeaderComponent={
            <View style={styles.listHeader}>
              <Text style={styles.eyebrow}>CAMPUSSTORE COLLECTION</Text>
              <Text style={styles.title}>{category.name}</Text>
              <Text style={styles.count}>{categoryProducts.length} {categoryProducts.length === 1 ? 'item' : 'items'} to explore</Text>
            </View>
          }
          ListEmptyComponent={
            <View style={styles.messageBox}>
              <Text style={styles.messageTitle}>Nothing here yet</Text>
              <Text style={styles.messageText}>We’re getting this collection ready. Explore another category for now.</Text>
            </View>
          }
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F7F8F3' },
  listContent: { paddingHorizontal: 16, paddingBottom: 24, flexGrow: 1 },
  listHeader: { paddingTop: 23, paddingBottom: 21 },
  eyebrow: { color: '#2F7651', fontSize: 10, fontWeight: '800', letterSpacing: 1.5 },
  title: { color: '#17342D', fontSize: 30, fontWeight: '800', marginTop: 9 },
  count: { color: '#6D7E73', fontSize: 13, marginTop: 6 },
  row: { gap: 12, marginBottom: 12 },
  messageBox: { margin: 20, padding: 24, backgroundColor: '#E9F1E8', borderRadius: 18 },
  messageTitle: { color: '#17342D', fontSize: 20, fontWeight: '800' },
  messageText: { color: '#587061', fontSize: 14, lineHeight: 21, marginTop: 8 },
});
