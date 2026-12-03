import { useState } from 'react';
import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CategoryCard } from '../../components/CategoryCard';
import { categories, type Category } from '../../data/categories';

export default function HomeScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');

  function openCategory(category: Category) {
    router.push({ pathname: '/category/[id]', params: { id: category.id } });
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <View style={styles.brandRow}>
          <View style={styles.mark}><Text style={styles.markText}>C</Text></View>
          <View style={styles.brandText}>
            <Text style={styles.brand}>CampusStore</Text>
            <Text style={styles.tagline}>Ready for your next class</Text>
          </View>
          <View style={styles.location}><Text style={styles.locationText}>⌖ Campus</Text></View>
        </View>

        <View style={styles.hero}>
          <Text style={styles.eyebrow}>YOUR CAMPUS, SORTED</Text>
          <Text style={styles.heroTitle}>Everyday essentials, close to class.</Text>
          <Text style={styles.heroBody}>Browse the little things that make a big day easier.</Text>
          <View style={styles.heroBadge}><Text style={styles.heroBadgeText}>Explore your essentials  ↗</Text></View>
        </View>

        <Text style={styles.searchLabel}>What are you looking for?</Text>
        <View style={styles.searchBox}>
          <Text style={styles.searchIcon}>⌕</Text>
          <TextInput
            accessibilityLabel="Search campus essentials"
            placeholder="Try notebooks, snacks, bottles..."
            placeholderTextColor="#8A958E"
            value={searchQuery}
            onChangeText={setSearchQuery}
            style={styles.input}
          />
          {searchQuery.length > 0 && (
            <Pressable accessibilityRole="button" accessibilityLabel="Clear search" onPress={() => setSearchQuery('')} style={styles.clearButton}>
              <Text style={styles.clearText}>×</Text>
            </Pressable>
          )}
        </View>
        {searchQuery.trim().length > 0 && <Text style={styles.preview}>Searching for: {searchQuery.trim()}</Text>}

        <View style={styles.sectionHeading}>
          <Text style={styles.sectionTitle}>Shop by Category</Text>
          <Text style={styles.sectionCount}>{categories.length} collections</Text>
        </View>
        <Text style={styles.sectionIntro}>From study sessions to dorm life, find your next campus essential.</Text>
        <View style={styles.grid}>
          {categories.map((category) => <CategoryCard key={category.id} category={category} onPress={openCategory} />)}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F7F8F3' },
  content: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 32 },
  brandRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 24 },
  mark: { width: 42, height: 42, borderRadius: 13, backgroundColor: '#2F7651', alignItems: 'center', justifyContent: 'center' },
  markText: { color: '#FFFFFF', fontSize: 23, fontWeight: '800' },
  brandText: { flex: 1, marginLeft: 10 },
  brand: { color: '#17342D', fontSize: 20, fontWeight: '800' },
  tagline: { color: '#76857C', fontSize: 11, marginTop: 2 },
  location: { borderRadius: 20, backgroundColor: '#E5EFE5', paddingVertical: 8, paddingHorizontal: 9 },
  locationText: { color: '#2F7651', fontSize: 11, fontWeight: '700' },
  hero: { backgroundColor: '#173F32', borderRadius: 24, padding: 24, marginBottom: 25 },
  eyebrow: { color: '#BCE3C5', fontSize: 10, fontWeight: '800', letterSpacing: 2, marginBottom: 12 },
  heroTitle: { color: '#FFFFFF', fontSize: 29, lineHeight: 35, fontWeight: '800', maxWidth: 260 },
  heroBody: { color: '#D4E5D9', fontSize: 14, lineHeight: 21, marginTop: 11, maxWidth: 280 },
  heroBadge: { alignSelf: 'flex-start', backgroundColor: '#E6F2E5', borderRadius: 20, paddingHorizontal: 13, paddingVertical: 9, marginTop: 20 },
  heroBadgeText: { color: '#205A3F', fontSize: 12, fontWeight: '700' },
  searchLabel: { color: '#17342D', fontWeight: '700', fontSize: 15, marginBottom: 10 },
  searchBox: { minHeight: 52, flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF', borderRadius: 14, borderWidth: 1, borderColor: '#E0E7DF', paddingHorizontal: 14 },
  searchIcon: { color: '#60756B', fontSize: 27, marginRight: 8 },
  input: { flex: 1, color: '#17342D', fontSize: 14, paddingVertical: 11 },
  clearButton: { width: 28, height: 28, borderRadius: 14, backgroundColor: '#E9F0EA', alignItems: 'center', justifyContent: 'center' },
  clearText: { color: '#4A6654', fontSize: 20, lineHeight: 23 },
  preview: { color: '#2F7651', marginTop: 9, fontSize: 13 },
  sectionHeading: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between', marginTop: 30 },
  sectionTitle: { color: '#17342D', fontSize: 21, fontWeight: '800', flex: 1 },
  sectionCount: { color: '#6D7E73', fontSize: 11 },
  sectionIntro: { color: '#6D7E73', fontSize: 13, lineHeight: 19, marginTop: 6, marginBottom: 18 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
});
