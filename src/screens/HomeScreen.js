import { useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import CategoryChips from '../components/CategoryChips';
import RecipeCard from '../components/RecipeCard';
import { categories, recipes } from '../data/recipes';

export default function HomeScreen() {
  const [category, setCategory] = useState('All');
  const visible = category === 'All' ? recipes : recipes.filter((r) => r.category === category);

  return (
    <View style={styles.screen}>
      <CategoryChips categories={categories} selected={category} onSelect={setCategory} />
      <FlatList
        key={category} // start each filter at the top
        data={visible}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <RecipeCard recipe={item} />}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  list: { paddingHorizontal: 16 },
});
