import React from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { COLORS } from '../config/colors';

interface ProgressBarProps {
  progress: number; // 0-100
  size?: 'small' | 'medium' | 'large';
  color?: string;
  animated?: boolean;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  progress,
  size = 'medium',
  color = COLORS.secondary,
  animated = true,
}) => {
  const animatedValue = React.useRef(new Animated.Value(progress)).current;

  React.useEffect(() => {
    if (animated) {
      Animated.timing(animatedValue, {
        toValue: progress,
        duration: 500,
        useNativeDriver: false,
      }).start();
    }
  }, [progress, animated, animatedValue]);

  const heightMap = {
    small: 4,
    medium: 8,
    large: 12,
  };

  const width = animatedValue.interpolate({
    inputRange: [0, 100],
    outputRange: ['0%', '100%'],
  });

  return (
    <View style={[styles.container, { height: heightMap[size] }]}>
      <Animated.View
        style={[
          styles.fill,
          { backgroundColor: color, width },
        ]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.lightGray,
    borderRadius: 10,
    overflow: 'hidden',
    width: '100%',
  },
  fill: {
    height: '100%',
    borderRadius: 10,
  },
});
