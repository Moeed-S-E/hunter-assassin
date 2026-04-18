import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ActivityIndicator, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, sendPasswordResetEmail } from 'firebase/auth';
import { auth } from '../../utils/firebase';
import axios from 'axios';

const API_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:8080';

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [isSignup, setIsSignup] = useState(false);

  const syncProfileAndRedirect = async (user: any) => {
    try {
      const token = await user.getIdToken();
      
      // Notify backend to sync/create profile
      await axios.post(`${API_URL}/api/v1/users/sync`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      router.replace('/(online)/game/TEST');
    } catch (error: any) {
      console.error('Profile sync failed:', error);
      Alert.alert('System Warning', 'Authentication successful, but profile sync failed. Retrying later.');
      router.replace('/(online)/game/TEST');
    }
  };

  const handleAuth = async () => {
    if (!email || !password) {
      Alert.alert('Input Error', 'Please enter both email and password.');
      return;
    }
    
    setLoading(true);
    try {
      let userCredential;
      if (isSignup) {
        userCredential = await createUserWithEmailAndPassword(auth, email, password);
        Alert.alert('Account Created', 'Welcome to the Shadow Protocol, Operator.');
      } else {
        userCredential = await signInWithEmailAndPassword(auth, email, password);
      }
      
      await syncProfileAndRedirect(userCredential.user);
    } catch (error: any) {
      let msg = error.message;
      if (error.code === 'auth/user-not-found') msg = 'No operator found with this email.';
      if (error.code === 'auth/wrong-password') msg = 'Invalid credentials sequence.';
      Alert.alert('Auth Failed', msg);
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    if (!email) {
      Alert.alert('Required', 'Enter your email first to receive reset instructions.');
      return;
    }
    try {
      await sendPasswordResetEmail(auth, email);
      Alert.alert('Reset Sent', 'Check your encrypted transmission (email) for instructions.');
    } catch (error: any) {
      Alert.alert('Error', error.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>OPERATOR ACCESS</Text>
      <Text style={styles.subtitle}>{isSignup ? 'ENROLLMENT PROTOCOL' : 'AUTHENTICATION REQUIRED'}</Text>
      
      <View style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="Email Address"
          placeholderTextColor="#444"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
        />
        <TextInput
          style={styles.input}
          placeholder="Security Code (Password)"
          placeholderTextColor="#444"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />
        
        <TouchableOpacity style={styles.loginBtn} onPress={handleAuth} disabled={loading}>
          {loading ? (
            <ActivityIndicator color="cyan" />
          ) : (
            <Text style={styles.btnText}>{isSignup ? 'CREATE PROFILE' : 'VALIDATE ACCESS'}</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.toggleBtn} 
          onPress={() => setIsSignup(!isSignup)}
          disabled={loading}
        >
          <Text style={styles.toggleText}>
            {isSignup ? 'ALREADY ENROLLED? LOGIN' : 'NEW OPERATOR? REGISTER'}
          </Text>
        </TouchableOpacity>

        {!isSignup && (
          <TouchableOpacity style={styles.forgotBtn} onPress={handleForgotPassword}>
            <Text style={styles.forgotText}>FORGOT ACCESS CODE?</Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity 
          style={styles.offlineBtn} 
          onPress={() => router.push('/(offline)/campaign')}
        >
          <Text style={styles.offlineText}>CONTINUE OFFLINE (GUEST MODE)</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#09090b',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 30,
  },
  title: {
    color: '#ff4f1a',
    fontSize: 28,
    fontWeight: '900',
    letterSpacing: 2,
  },
  subtitle: {
    color: '#333',
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 3,
    marginTop: 5,
    marginBottom: 40,
  },
  form: {
    width: '100%',
  },
  input: {
    backgroundColor: '#050505',
    borderWidth: 1,
    borderColor: '#1a1a1a',
    color: 'white',
    padding: 18,
    borderRadius: 12,
    marginBottom: 15,
    fontSize: 15,
  },
  loginBtn: {
    backgroundColor: '#1a1a1a',
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'cyan',
    alignItems: 'center',
    marginTop: 10,
    shadowColor: 'cyan',
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  btnText: {
    color: 'cyan',
    fontWeight: '900',
    letterSpacing: 2,
  },
  toggleBtn: {
    marginTop: 25,
    alignItems: 'center',
  },
  toggleText: {
    color: '#666',
    fontSize: 12,
    fontWeight: 'bold',
  },
  forgotBtn: {
    marginTop: 15,
    alignItems: 'center',
  },
  forgotText: {
    color: '#444',
    fontSize: 11,
    textDecorationLine: 'underline',
  },
  offlineBtn: {
    marginTop: 50,
    alignItems: 'center',
  },
  offlineText: {
    color: '#222',
    fontSize: 11,
    fontWeight: 'bold',
  }
});
