import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { useGameStore } from '../../../store/gameStore';

export default function GameScreen() {
  const { code } = useLocalSearchParams();
  const myRole = useGameStore((s) => s.myRole) || 'Civilian';
  const myTargetId = useGameStore((s) => s.myTargetId);
  const events = useGameStore((s) => s.events);

  return (
    <View style={{ flex: 1, backgroundColor: '#09090b', padding: 20 }}>
      <Text style={{ color: 'gray', fontSize: 12, marginTop: 40 }}>SECURE CONNECTION: {code}</Text>
      
      {/* Role Reveal Card Stub */}
      <View style={{ backgroundColor: '#111', padding: 30, borderRadius: 10, borderWidth: 1, borderColor: '#333', marginTop: 20 }}>
        <Text style={{ color: 'gray', fontSize: 14, textAlign: 'center' }}>YOUR ASSIGNMENT</Text>
        <Text style={{ color: myRole === 'assassin' ? '#ff4f1a' : 'cyan', fontSize: 40, fontWeight: 'bold', textAlign: 'center', marginTop: 10 }}>
          {myRole.toUpperCase()}
        </Text>
        {myTargetId && (
          <Text style={{ color: 'white', textAlign: 'center', marginTop: 15 }}>TARGET: Unknown Operative</Text>
        )}
      </View>

      {/* Action Buttons */}
      <View style={{ marginTop: 40, flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
        <TouchableOpacity style={{ backgroundColor: '#222', width: '48%', padding: 20, borderRadius: 10, marginBottom: 15 }}>
          <Text style={{ color: 'white', textAlign: 'center', fontWeight: 'bold' }}>STRIKE</Text>
        </TouchableOpacity>
        <TouchableOpacity style={{ backgroundColor: '#222', width: '48%', padding: 20, borderRadius: 10, marginBottom: 15 }}>
          <Text style={{ color: 'white', textAlign: 'center', fontWeight: 'bold' }}>EXPOSE</Text>
        </TouchableOpacity>
        <TouchableOpacity style={{ backgroundColor: '#222', width: '48%', padding: 20, borderRadius: 10, marginBottom: 15 }}>
          <Text style={{ color: 'white', textAlign: 'center', fontWeight: 'bold' }}>ACCUSE</Text>
        </TouchableOpacity>
        <TouchableOpacity style={{ backgroundColor: '#222', width: '48%', padding: 20, borderRadius: 10, marginBottom: 15 }}>
          <Text style={{ color: 'white', textAlign: 'center', fontWeight: 'bold' }}>VANISH</Text>
        </TouchableOpacity>
      </View>

      {/* Live Event Feed */}
      <Text style={{ color: 'gray', marginTop: 20, marginBottom: 10, fontSize: 12, fontWeight: 'bold' }}>LIVE EVENT FEED</Text>
      <ScrollView style={{ flex: 1, backgroundColor: '#111', borderRadius: 5, padding: 10 }}>
        {events.length === 0 ? (
          <Text style={{ color: '#444' }}>Awaiting network activity...</Text>
        ) : (
          events.map((e, i) => (
            <Text key={i} style={{ color: 'white', marginBottom: 5 }}>[SYSTEM] {e}</Text>
          ))
        )}
      </ScrollView>
    </View>
  );
}
