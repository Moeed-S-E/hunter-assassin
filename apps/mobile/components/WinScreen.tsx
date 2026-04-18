import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import LottieView from 'lottie-react-native';

interface WinScreenProps {
  winner: 'assassins' | 'hunters';
  myRole: string;
  onRestart: () => void;
}

export const WinScreen: React.FC<WinScreenProps> = ({ winner, myRole, onRestart }) => {
  const isWinner = (myRole === 'ASSASSIN' && winner === 'assassins') || 
                   (myRole === 'HUNTER' && winner === 'hunters');

  return (
    <View style={styles.container}>
      <LottieView
        autoPlay
        loop={isWinner}
        style={styles.animation}
        source={isWinner ? 
          require('../assets/animations/victory_confetti.json') : 
          require('../assets/animations/defeat_explosion.json')
        }
      />
      
      <View style={styles.card}>
        <Text style={[styles.title, { color: isWinner ? 'cyan' : '#ff4f1a' }]}>
          {isWinner ? 'MISSION SUCCESS' : 'MISSION FAILED'}
        </Text>
        <Text style={styles.subtitle}>
          {winner.toUpperCase()} DOMINATION
        </Text>
        
        <TouchableOpacity style={styles.button} onPress={onRestart}>
          <Text style={styles.buttonText}>RETURN TO LOBBY</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.95)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 100,
  },
  animation: {
    width: 400,
    height: 400,
    position: 'absolute',
  },
  card: {
    backgroundColor: '#111',
    padding: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#333',
    alignItems: 'center',
    width: '80%',
  },
  title: {
    fontSize: 28,
    fontWeight: '900',
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    color: '#666',
    fontSize: 16,
    marginBottom: 30,
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#222',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#444',
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    letterSpacing: 1.2,
  }
});
