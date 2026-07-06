/**
 * ProgressBar — a rounded track with an accent fill.
 * `onDark` uses the translucent-ivory track used on feature cards.
 */
import React from 'react';
import { View } from 'react-native';
import { useTheme } from '../theme';

export const ProgressBar: React.FC<{
  progress: number; // 0..1
  height?: number;
  width?: number | `${number}%`;
  onDark?: boolean;
}> = ({ progress, height = 5, width = '100%', onDark }) => {
  const t = useTheme();
  return (
    <View
      style={{
        width,
        height,
        borderRadius: t.radii.pill,
        backgroundColor: onDark ? 'rgba(247,244,238,0.16)' : t.colors.progressTrack,
        overflow: 'hidden',
      }}>
      <View
        style={{
          width: `${Math.max(0, Math.min(1, progress)) * 100}%`,
          height: '100%',
          borderRadius: t.radii.pill,
          backgroundColor: t.colors.accent,
        }}
      />
    </View>
  );
};
