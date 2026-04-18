import { View, Text } from 'react-native';
import { Link } from 'expo-router';

export default function Index() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#09090b' }}>
      <Text style={{ color: '#ff4f1a', fontSize: 32, fontWeight: 'bold' }}>HUNTER ASSASSIN</Text>
      <Text style={{ color: 'white', marginTop: 10 }}>SHADOW PROTOCOL</Text>
      
      <Link href="/(auth)/login" style={{ marginTop: 40, color: 'cyan' }}>Proceed to Login</Link>
    </View>
  );
}
