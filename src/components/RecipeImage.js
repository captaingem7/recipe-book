import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { ActivityIndicator, Image, StyleSheet, View } from 'react-native';
import { colors } from '../theme';

// Shows a spinner while the image loads and an icon if it fails.
export default function RecipeImage({ uri, style }) {
  const [status, setStatus] = useState('loading');

  return (
    <View style={[styles.box, style]}>
      {status !== 'error' && (
        <Image
          source={{ uri }}
          style={StyleSheet.absoluteFill}
          resizeMode="cover"
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('error')}
        />
      )}
      {status === 'loading' && <ActivityIndicator color={colors.primary} />}
      {status === 'error' && (
        <Ionicons name="image-outline" size={36} color={colors.muted} accessibilityLabel="Image unavailable" />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    backgroundColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
});
