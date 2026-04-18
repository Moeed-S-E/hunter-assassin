import React, { useEffect } from 'react';
import { StyleSheet, View, Text } from 'react-native';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withTiming, 
  interpolate 
} from 'react-native-reanimated';

interface RoleRevealCardProps {
  role: 'ASSASSIN' | 'HUNTER' | 'CIVILIAN';
}

export const RoleRevealCard: React.FC<RoleRevealCardProps> = ({ role }) => {
  const rotateY = useSharedValue(0);

  useEffect(() => {
    // Start flip after short delay
    const timeout = setTimeout(() => {
      rotateY.value = withTiming(180, { duration: 600 });
    }, 500);
    return () => clearTimeout(timeout);
  }, []);

  const frontStyle = useAnimatedStyle(() => {
    const rotate = interpolate(rotateY.value, [0, 180], [0, 180]);
    return {
      transform: [{ rotateY: `${rotate}deg` }],
      backfaceVisibility: 'hidden',
    };
  });

  const backStyle = useAnimatedStyle(() => {
    const rotate = interpolate(rotateY.value, [0, 180], [180, 360]);
    return {
      transform: [{ rotateY: `${rotate}deg` }],
      backfaceVisibility: 'hidden',
    };
  });

  const getRoleColor = () => {
    switch (role) {
      case 'ASSASSIN': return '#ff4f1a';
      case 'HUNTER': return '#00ffff';
      default: return '#ffffff';
    }
  };

  return (
    <View style={styles.container}>
      {/* Front of Card (Cover) */}
      <Animated.View style={[styles.card, styles.frontCard, frontStyle]}>
        <Text style={styles.mysteryText}>?</Text>
      </Animated.View>

      {/* Back of Card (Reveal) */}
      <Animated.View style={[styles.card, styles.backCard, { borderColor: getRoleColor() }, backStyle]}>
        <Text style={styles.revealLabel}>YOUR ASSIGNMENT</Text>
        <Text style={[styles.roleText, { color: getRoleColor() }]}>{role}</Text>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: 280,
    height: 180,
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    borderRadius: 15,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  frontCard: {
    backgroundColor: '#1a1a1a',
    borderColor: '#333',
  },
  backCard: {
    backgroundColor: '#111',
  },
  mysteryText: {
    fontSize: 80,
    fontWeight: 'bold',
    color: '#333',
  },
  revealLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  roleText: {
    fontSize: 48,
    fontWeight: '900',
    letterSpacing: 2,
  },
});
