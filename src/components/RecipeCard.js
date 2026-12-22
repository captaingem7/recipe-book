import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useFavourites } from '../context/Favourites';
import { colors } from '../theme';
import RecipeImage from './RecipeImage';

export default function RecipeCard({ recipe }) {
  const navigation = useNavigation();
  const { isFavourite } = useFavourites();

  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => navigation.navigate('Detail', { id: recipe.id })}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <RecipeImage uri={recipe.image} style={styles.image} />
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={2}>{recipe.name}</Text>
        <View style={styles.row}>
          <Text style={styles.meta} numberOfLines={1}>
            {recipe.time} min · {recipe.category}
          </Text>
          {isFavourite(recipe.id) && <Ionicons name="heart" size={16} color={colors.primary} />}
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
    marginBottom: 16,
  },
  pressed: { opacity: 0.8 },
  image: { width: '100%', height: 170 },
  info: { padding: 12, gap: 6 },
  name: { fontSize: 17, fontWeight: '700', color: colors.text },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  meta: { flexShrink: 1, color: colors.muted },
});
