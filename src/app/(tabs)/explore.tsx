import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CategoryCard } from '../../components/CategoryCard';
import { categories, type Category } from '../../data/categories';

export default function ExploreScreen() {
  const router = useRouter();

  function openCategory(category: Category) {
    router.push({ pathname: '/category/[id]', params: { id: category.id } });
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.eyebrow}>BROWSE CAMPUSSTORE</Text>
        <Text style={styles.title}>Explore</Text>
        <Text style={styles.intro}>Pick a collection and find what you need for the day ahead.</Text>
        <View style={styles.grid}>
          {categories.map((category) => <CategoryCard key={category.id} category={category} onPress={openCategory} />)}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F7F8F3' },
  content: { paddingHorizontal: 20, paddingTop: 24, paddingBottom: 32 },
  eyebrow: { color: '#2F7651', fontSize: 11, fontWeight: '800', letterSpacing: 1.6 },
  title: { color: '#17342D', fontSize: 34, fontWeight: '800', marginTop: 10 },
  intro: { color: '#6D7E73', fontSize: 15, lineHeight: 22, marginTop: 8, marginBottom: 25 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
});
