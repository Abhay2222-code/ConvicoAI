import React from 'react';
import { StyleSheet, View, type ViewStyle } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';
import { COLORS } from '../constants/theme';

interface StoryArtworkProps {
  colors: string[];
  accentColor: string;
  iconName: string;
  iconSize?: number;
  style?: ViewStyle;
  children?: React.ReactNode;
}

export function StoryArtwork({
  colors,
  accentColor,
  iconName,
  iconSize = 32,
  style,
  children,
}: StoryArtworkProps) {
  return (
    <LinearGradient
      colors={colors}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[styles.container, style]}>
      {/* Atmospheric layered backdrop */}
      <View
        style={[
          styles.orbPrimary,
          { backgroundColor: accentColor },
        ]}
        pointerEvents="none"
      />
      <View
        style={[
          styles.orbRing,
          { borderColor: accentColor },
        ]}
        pointerEvents="none"
      />
      <View style={styles.centerEmblem} pointerEvents="none">
        <Icon name={iconName} size={iconSize} color={accentColor} />
      </View>

      {children}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
    position: 'relative',
  },
  orbPrimary: {
    position: 'absolute',
    width: 110,
    height: 110,
    borderRadius: 999,
    opacity: 0.16,
    top: -24,
    right: -20,
  },
  orbRing: {
    position: 'absolute',
    width: 140,
    height: 140,
    borderRadius: 999,
    borderWidth: 1,
    opacity: 0.18,
    bottom: -48,
    left: -34,
  },
  centerEmblem: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
    opacity: 0.9,
  },
  // Slight subtle vignette overlay is provided by children when needed
  overlayTint: {
    backgroundColor: COLORS.overlayDark,
  },
});
