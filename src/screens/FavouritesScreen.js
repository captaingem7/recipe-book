import { Ionicons } from '@expo/vector-icons';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import RecipeCard from '../components/RecipeCard';
import { useFavourites } from '../context/Favourites';
import { recipes } from '../data/recipes';
import { colors } from '../theme';

export default function FavouritesScreen() {
  const { ids } = useFavourites();
  const favourites = recipes.filter((r) => ids.includes(r.id));

  if (favourites.length === 0) {
    return (
      <View style={styles.empty}>
        <Ionicons name="heart-outline" size={64} color={colors.primary} />
        <Text style={styles.title}>No favourites yet</Text>
        <Text style={styles.text}>Open a recipe and tap the heart to save it here.</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={favourites}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <RecipeCard recipe={item} />}
      contentContainerStyle={styles.list}
    />
  );
}

const styles = StyleSheet.create({
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32, gap: 8 },
  title: { fontSize: 20, fontWeight: '700', color: colors.text },
  text: { textAlign: 'center', color: colors.muted },
  list: { padding: 16 },
});
