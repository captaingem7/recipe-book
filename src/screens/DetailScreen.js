import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import RecipeImage from '../components/RecipeImage';
import { useFavourites } from '../context/Favourites';
import { recipes } from '../data/recipes';
import { colors } from '../theme';

export default function DetailScreen({ route }) {
  const recipe = recipes.find((r) => r.id === route.params.id);
  const { isFavourite, toggle } = useFavourites();
  const favourite = isFavourite(recipe.id);

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <RecipeImage uri={recipe.image} style={styles.image} />
      <View style={styles.body}>
        <Text style={styles.name}>{recipe.name}</Text>
        <Text style={styles.meta}>{recipe.time} min · {recipe.category}</Text>

        <Pressable
          accessibilityRole="button"
          onPress={() => toggle(recipe.id)}
          style={[styles.button, favourite && styles.buttonActive]}
        >
          <Ionicons
            name={favourite ? 'heart' : 'heart-outline'}
            size={20}
            color={favourite ? '#fff' : colors.primary}
          />
          <Text style={[styles.buttonText, favourite && styles.buttonTextActive]}>
            {favourite ? 'Remove from favourites' : 'Add to favourites'}
          </Text>
        </Pressable>

        <Text style={styles.heading}>Ingredients</Text>
        {recipe.ingredients.map((item) => (
          <View key={item} style={styles.row}>
            <Text style={styles.bullet}>•</Text>
            <Text style={styles.text}>{item}</Text>
          </View>
        ))}

        <Text style={styles.heading}>Steps</Text>
        {recipe.steps.map((step, index) => (
          <View key={step} style={styles.row}>
            <Text style={styles.bullet}>{index + 1}.</Text>
            <Text style={styles.text}>{step}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { paddingBottom: 32 },
  image: { width: '100%', height: 240 },
  body: { padding: 16 },
  name: { fontSize: 24, fontWeight: '800', color: colors.text },
  meta: { color: colors.muted, marginTop: 4 },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 16,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  buttonActive: { backgroundColor: colors.primary },
  buttonText: { color: colors.primary, fontWeight: '700' },
  buttonTextActive: { color: '#fff' },
  heading: { fontSize: 18, fontWeight: '700', color: colors.text, marginTop: 24, marginBottom: 8 },
  row: { flexDirection: 'row', marginBottom: 8 },
  bullet: { width: 24, color: colors.primary, fontWeight: '700' },
  text: { flex: 1, color: colors.text, lineHeight: 21 },
});
