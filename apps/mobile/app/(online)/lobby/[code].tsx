import { View, Text, Button } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useGameStore } from '../../../store/gameStore';

export default function LobbyScreen() {
  const { code } = useLocalSearchParams();
  const router = useRouter();
  const players = useGameStore((s) => s.players);

  const startMatch = () => {
    // In complete version: POST to /api/v1/rooms/:code/start
    // That route then assigns roles and emits 'role:assigned' via sockets
    // Mocking route change for Phase 2 stub
    router.replace(`/(online)/game/${code}`);
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#09090b', padding: 20 }}>
      <Text style={{ color: '#ff4f1a', fontSize: 32, fontWeight: 'bold', marginTop: 40 }}>LOBBY: {code}</Text>
      <Text style={{ color: 'gray', marginBottom: 20 }}>Awaiting Operatives...</Text>
      
      {players.map((p, i) => (
        <View key={i} style={{ padding: 10, borderBottomWidth: 1, borderColor: '#333' }}>
          <Text style={{ color: 'white', fontSize: 18 }}>{p.username}</Text>
        </View>
      ))}

      <View style={{ marginTop: 'auto', marginBottom: 40 }}>
        <Button title="[ HOST: START MATCH ]" color="#ff4f1a" onPress={startMatch} />
      </View>
    </View>
  );
}
