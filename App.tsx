import { useState } from 'react';
import { Alert, Pressable, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { CategoryCard } from './src/components/CategoryCard';
import { categories, type Category } from './src/data/categories';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');

  function openCategory(category: Category) {
    Alert.alert(category.name, `You selected ${category.name}. Category pages are coming next!`);
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.headerRow}>
          <View style={styles.brandMark}><Text style={styles.brandLetter}>C</Text></View>
          <View style={styles.brandCopy}>
            <Text style={styles.brandName}>CampusStore</Text>
            <Text style={styles.tagline}>Ready for your next class</Text>
          </View>
          <Text style={styles.location}>⌖ Campus</Text>
        </View>

        <View style={styles.hero}>
          <Text style={styles.heroLabel}>YOUR CAMPUS, SORTED</Text>
          <Text style={styles.heroTitle}>Everyday essentials, close to class.</Text>
          <Text style={styles.heroBody}>Browse the little things that make a big day easier.</Text>
        </View>

        <Text style={styles.searchLabel}>What are you looking for?</Text>
        <View style={styles.searchBox}>
          <TextInput
            accessibilityLabel="Search campus essentials"
            placeholder="Try notebooks, snacks, bottles..."
            placeholderTextColor="#8A958E"
            value={searchQuery}
            onChangeText={setSearchQuery}
            style={styles.searchInput}
          />
          {searchQuery.length > 0 && (
            <Pressable accessibilityRole="button" accessibilityLabel="Clear search" onPress={() => setSearchQuery('')} style={styles.clearButton}>
              <Text style={styles.clearText}>×</Text>
            </Pressable>
          )}
        </View>
        {searchQuery.trim().length > 0 && <Text style={styles.preview}>Searching for: {searchQuery.trim()}</Text>}

        <Text style={styles.sectionTitle}>Shop by Category</Text>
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
  headerRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 24 },
  brandMark: { width: 42, height: 42, borderRadius: 13, backgroundColor: '#2F7651', alignItems: 'center', justifyContent: 'center' },
  brandLetter: { color: '#FFFFFF', fontSize: 23, fontWeight: '800' },
  brandCopy: { flex: 1, marginLeft: 10 },
  brandName: { color: '#17342D', fontSize: 20, fontWeight: '800' },
  tagline: { color: '#76857C', fontSize: 11, marginTop: 2 },
  location: { color: '#2F7651', fontSize: 11, fontWeight: '700', backgroundColor: '#E5EFE5', borderRadius: 20, padding: 8 },
  hero: { backgroundColor: '#173F32', borderRadius: 24, padding: 24, marginBottom: 25 },
  heroLabel: { color: '#BCE3C5', fontSize: 10, fontWeight: '800', letterSpacing: 2, marginBottom: 12 },
  heroTitle: { color: '#FFFFFF', fontSize: 29, lineHeight: 35, fontWeight: '800', maxWidth: 260 },
  heroBody: { color: '#D4E5D9', fontSize: 14, lineHeight: 21, marginTop: 11 },
  searchLabel: { color: '#17342D', fontWeight: '700', fontSize: 15, marginBottom: 10 },
  searchBox: { minHeight: 52, flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF', borderRadius: 14, borderWidth: 1, borderColor: '#E0E7DF', paddingHorizontal: 14 },
  searchInput: { flex: 1, color: '#17342D', fontSize: 14, paddingVertical: 11 },
  clearButton: { width: 28, height: 28, borderRadius: 14, backgroundColor: '#E9F0EA', alignItems: 'center', justifyContent: 'center' },
  clearText: { color: '#4A6654', fontSize: 20, lineHeight: 23 },
  preview: { color: '#2F7651', marginTop: 9, fontSize: 13 },
  sectionTitle: { color: '#17342D', fontSize: 21, fontWeight: '800', marginTop: 30 },
  sectionIntro: { color: '#6D7E73', fontSize: 13, lineHeight: 19, marginTop: 6, marginBottom: 18 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
});
