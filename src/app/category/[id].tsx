import { Stack, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { categories } from '../../data/categories';

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const category = categories.find((item) => item.id === id);

  return (
    <SafeAreaView style={styles.safeArea} edges={['left', 'right', 'bottom']}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />
      {category ? (
        <View style={styles.messageBox}>
          <Text style={styles.eyebrow}>CAMPUSSTORE COLLECTION</Text>
          <Text style={styles.title}>{category.name}</Text>
          <Text style={styles.messageText}>Products are coming next. Check back after the next assignment!</Text>
        </View>
      ) : (
        <View style={styles.messageBox}>
          <Text style={styles.title}>Category not found</Text>
          <Text style={styles.messageText}>Go back and choose a category from Home or Explore.</Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F7F8F3' },
  messageBox: { margin: 20, padding: 24, backgroundColor: '#E9F1E8', borderRadius: 18 },
  eyebrow: { color: '#2F7651', fontSize: 10, fontWeight: '800', letterSpacing: 1.5 },
  title: { color: '#17342D', fontSize: 28, fontWeight: '800', marginTop: 9 },
  messageText: { color: '#587061', fontSize: 14, lineHeight: 21, marginTop: 10 },
});
