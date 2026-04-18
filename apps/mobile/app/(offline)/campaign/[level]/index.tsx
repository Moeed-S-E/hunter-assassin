// Offline Game Level Component
import { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { BotManager } from '../../../../engine/BotManager';
import { useGameStore } from '../../../../store/gameStore';
import { soundManager } from '../../../../utils/soundManager';
import { RoleRevealCard } from '../../../../components/RoleRevealCard';
import { WinScreen } from '../../../../components/WinScreen';

export default function OfflineGame() {
  const { level } = useLocalSearchParams();
  const router = useRouter();
  const { t } = useTranslation();
  const [events, setEvents] = useState<string[]>([]);
  const [showReveal, setShowReveal] = useState(true);
  const [cooldown, setCooldown] = useState(0);
  
  const { 
    myRole, 
    setRole, 
    status, 
    setWinner, 
    winner, 
    resetGame 
  } = useGameStore();

  useEffect(() => {
    // Phase 3 Stub: Initialize offline game
    setRole('hunter', 'b1'); // User is always Hunter in briefing for now
    
    const dummyBots = [
      { id: 'b1', name: 'Ghost', role: 'assassin', difficulty: 'easy', state: 'IDLE' },
      { id: 'b2', name: 'Hound', role: 'hunter', difficulty: 'easy', state: 'IDLE' },
      { id: 'b3', name: 'Shadow', role: 'assassin', difficulty: 'medium', state: 'IDLE' },
    ];
    
    // @ts-ignore
    const botManager = new BotManager(dummyBots, {}, (action) => {
      setEvents((prev) => [`Bot ${action.botId} executed ${action.type}`, ...prev].slice(0, 50));
      // Logic: If bot executes STRIKE and hits user, game over
    });

    botManager.start(() => ({
       roomCode: 'OFFLINE',
       players: [],
       events: [],
       mode: 'offline',
       currentRound: 1
    }));

    // Reveal timer
    const revealTimer = setTimeout(() => setShowReveal(false), 3000);
    
    return () => {
      botManager.stop();
      clearTimeout(revealTimer);
    };
  }, []);

  // Cooldown effect
  useEffect(() => {
    if (cooldown > 0) {
      const timer = setTimeout(() => setCooldown(cooldown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [cooldown]);

  const handleExpose = () => {
    if (cooldown > 0) return;
    soundManager.play('expose');
    setCooldown(10); // 10s cooldown
    setEvents((prev) => [`[YOU] Scouted the area...`, ...prev]);
  };

  const handleStrike = () => {
    soundManager.play('strike');
    setEvents((prev) => [`[YOU] Strike executed!`, ...prev]);
    // For demo/stub, just win after one strike
    setTimeout(() => {
      soundManager.play('win');
      setWinner('hunters');
    }, 1000);
  };

  if (winner) {
    return (
      <WinScreen 
        winner={winner} 
        myRole={myRole || 'HUNTER'} 
        onRestart={() => {
          resetGame();
          router.replace('/(offline)/campaign');
        }} 
      />
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>
        {t('LEVEL')} {level} • {t('FEED_OBSERVING')}
      </Text>
      
      {showReveal ? (
        <View style={styles.revealContainer}>
          <RoleRevealCard role="HUNTER" />
        </View>
      ) : (
        <>
          <View style={styles.assignmentCard}>
            <Text style={styles.assignmentLabel}>{t('ASSIGNMENT')}</Text>
            <Text style={styles.roleText}>{t('HUNTER')}</Text>
          </View>

          <View style={styles.actionsContainer}>
            <TouchableOpacity 
              style={[styles.actionBtn, cooldown > 0 && styles.disabledBtn]} 
              onPress={handleExpose}
              disabled={cooldown > 0}
            >
              <Text style={styles.btnText}>{cooldown > 0 ? `${cooldown}s` : t('EXPOSE')}</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.actionBtn} onPress={handleStrike}>
              <Text style={styles.btnText}>{t('STRIKE')}</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.feedHeader}>LIVE EVENT FEED</Text>
          <ScrollView style={styles.feed}>
            {events.length === 0 ? (
              <Text style={styles.emptyText}>{t('FEED_OBSERVING')}</Text>
            ) : (
              events.map((e, i) => (
                <Text key={i} style={styles.eventText}>{e}</Text>
              ))
            )}
          </ScrollView>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, 
    backgroundColor: '#09090b', 
    padding: 24 
  },
  header: {
    color: '#444', 
    fontSize: 12, 
    marginTop: 40,
    fontWeight: 'bold',
    letterSpacing: 1
  },
  revealContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  assignmentCard: {
    backgroundColor: '#111', 
    padding: 30, 
    borderRadius: 16, 
    borderWidth: 1, 
    borderColor: '#222', 
    marginTop: 20,
    alignItems: 'center'
  },
  assignmentLabel: {
    color: '#666', 
    fontSize: 14, 
    letterSpacing: 1
  },
  roleText: {
    color: 'cyan', 
    fontSize: 48, 
    fontWeight: '900', 
    marginTop: 10 
  },
  actionsContainer: {
    marginTop: 40, 
    flexDirection: 'row', 
    justifyContent: 'space-between' 
  },
  actionBtn: {
    backgroundColor: '#1a1a1a', 
    width: '48%', 
    paddingVertical: 20, 
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#333'
  },
  disabledBtn: {
    opacity: 0.5,
    backgroundColor: '#000'
  },
  btnText: {
    color: 'white', 
    textAlign: 'center', 
    fontWeight: 'bold',
    fontSize: 16
  },
  feedHeader: {
    color: '#333', 
    marginTop: 30, 
    marginBottom: 10, 
    fontSize: 11, 
    fontWeight: '900', 
    letterSpacing: 1.5 
  },
  feed: {
    flex: 1, 
    backgroundColor: '#050505', 
    borderRadius: 12, 
    padding: 16,
    borderWidth: 1,
    borderColor: '#111'
  },
  emptyText: {
    color: '#222',
    fontStyle: 'italic'
  },
  eventText: {
    color: '#888', 
    marginBottom: 8,
    fontSize: 13,
    fontFamily: 'monospace'
  }
});

