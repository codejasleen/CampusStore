import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import type { Category } from '../data/categories';

type Props = {
  category: Category;
  onPress: (category: Category) => void;
};

export function CategoryCard({ category, onPress }: Props) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Browse ${category.name}`}
      onPress={() => onPress(category)}
      style={styles.card}
    >
      <View style={styles.imageBox}>
        {imageFailed ? (
          <Text style={styles.fallback}>C</Text>
        ) : (
          <Image source={{ uri: category.image }} style={styles.image} onError={() => setImageFailed(true)} />
        )}
      </View>
      <View style={styles.labelRow}>
        <Text style={styles.name} numberOfLines={2}>{category.name}</Text>
        <Text style={styles.arrow}>↗</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { width: '48%', marginBottom: 15, borderRadius: 18, backgroundColor: '#FFFFFF', overflow: 'hidden', borderWidth: 1, borderColor: '#E5E9E4' },
  imageBox: { height: 112, backgroundColor: '#DCE9DF', alignItems: 'center', justifyContent: 'center' },
  image: { width: '100%', height: '100%' },
  fallback: { color: '#3B765D', fontSize: 40, fontWeight: '800' },
  labelRow: { paddingHorizontal: 13, paddingVertical: 13, minHeight: 57, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  name: { color: '#17342D', fontWeight: '700', fontSize: 15, flex: 1, paddingRight: 5 },
  arrow: { color: '#3B765D', fontSize: 20, fontWeight: '700' },
});
