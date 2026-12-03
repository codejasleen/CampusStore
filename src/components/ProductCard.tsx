import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import type { Product } from '../data/products';

type Props = {
  product: Product;
  onAdd: (product: Product) => void;
};

export function ProductCard({ product, onAdd }: Props) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <View style={styles.card}>
      <View style={styles.imageBox}>
        {imageFailed ? (
          <Text style={styles.fallback}>C</Text>
        ) : (
          <Image source={{ uri: product.image }} style={styles.image} onError={() => setImageFailed(true)} />
        )}
      </View>
      <View style={styles.body}>
        <Text style={styles.name} numberOfLines={2}>{product.name}</Text>
        <Text style={styles.quantity}>{product.quantity}</Text>
        <View style={styles.bottomRow}>
          <Text style={styles.price}>₹{product.price}</Text>
          <Pressable accessibilityRole="button" accessibilityLabel={`Add ${product.name}`} onPress={() => onAdd(product)} style={styles.addButton}>
            <Text style={styles.addText}>ADD</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { flex: 1, backgroundColor: '#FFFFFF', borderRadius: 18, borderWidth: 1, borderColor: '#E5E9E4', overflow: 'hidden' },
  imageBox: { height: 128, backgroundColor: '#E3EDE6', alignItems: 'center', justifyContent: 'center' },
  image: { width: '100%', height: '100%' },
  fallback: { color: '#3B765D', fontSize: 40, fontWeight: '800' },
  body: { padding: 12, minHeight: 118 },
  name: { color: '#17342D', fontSize: 15, fontWeight: '700', minHeight: 38 },
  quantity: { color: '#77857D', fontSize: 12, marginTop: 3 },
  bottomRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 13 },
  price: { color: '#17342D', fontSize: 17, fontWeight: '800' },
  addButton: { backgroundColor: '#DDF2E2', borderRadius: 9, paddingVertical: 8, paddingHorizontal: 11 },
  addText: { color: '#2F7651', fontWeight: '800', fontSize: 12 },
});
