import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
// import { LevelConfig } from '../../../../packages/shared/src/types/level';

const LEVELS = Array.from({ length: 10 }).map((_, i) => ({
  id: i + 1,
  name: `Sector ${i + 1}`,
  locked: i > 2 // Mock lock condition: levels 4-10 are locked
}));

export default function CampaignMap() {
  const router = useRouter();

  const handleLevelSelect = (levelId: number) => {
    router.push(`/(offline)/campaign/${levelId}/game`);
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#09090b', padding: 20 }}>
      <Text style={{ color: '#ff4f1a', fontSize: 32, fontWeight: 'bold', marginTop: 40, textAlign: 'center' }}>
        SHADOW CAMPAIGN
      </Text>
      <Text style={{ color: 'gray', textAlign: 'center', marginBottom: 30 }}>SELECT SECTOR</Text>
      
      <ScrollView contentContainerStyle={{ alignItems: 'center' }}>
        {LEVELS.map((level) => (
          <TouchableOpacity 
            key={level.id} 
            disabled={level.locked}
            onPress={() => handleLevelSelect(level.id)}
            style={{ 
              backgroundColor: level.locked ? '#1a1a1a' : '#222', 
              width: '80%', 
              padding: 20, 
              borderRadius: 10, 
              marginBottom: 20,
              borderWidth: 1,
              borderColor: level.locked ? '#333' : '#ff4f1a',
              opacity: level.locked ? 0.5 : 1
            }}
          >
            <Text style={{ color: level.locked ? '#555' : 'white', fontSize: 20, fontWeight: 'bold', textAlign: 'center' }}>
              {level.locked ? '[ RESTRICTED ]' : level.name}
            </Text>
            {level.locked && <Text style={{ color: 'red', textAlign: 'center', marginTop: 5 }}>Requires 3 Stars</Text>}
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}
