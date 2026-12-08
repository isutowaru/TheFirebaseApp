import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ActivityIndicator, Platform, StyleSheet } from 'react-native';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, signInAnonymously, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { FIREBASE_AUTH } from '../../FirebaseConfig';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  // satu fungsi untuk menangani loading dan error
  const proses = async (aksi: () => Promise<unknown>) => {
    setLoading(true);
    try {
      await aksi();
    } catch (error: any) {
      alert('Gagal: ' + error.message); // jalan di HP dan web
    } finally {
      setLoading(false);
    }
  };

  const masuk = () => proses(() => signInWithEmailAndPassword(FIREBASE_AUTH, email.trim(), password));
  const daftar = () => proses(() => createUserWithEmailAndPassword(FIREBASE_AUTH, email.trim(), password));
  const masukTamu = () => proses(() => signInAnonymously(FIREBASE_AUTH));
  const masukGoogle = () => {
    if (Platform.OS !== 'web') {
      alert('Login Google hanya tersedia di versi web');
      return;
    }
    proses(() => signInWithPopup(FIREBASE_AUTH, new GoogleAuthProvider()));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.judul}>Selamat Datang</Text>
      <Text style={styles.subjudul}>Silakan masuk atau daftar akun</Text>

      <TextInput style={styles.input} placeholder="Email" value={email} onChangeText={setEmail}
        autoCapitalize="none" keyboardType="email-address" />
      <TextInput style={styles.input} placeholder="Password" value={password} onChangeText={setPassword}
        autoCapitalize="none" secureTextEntry />

      {loading ? (
        <ActivityIndicator size="large" color="#2563EB" />
      ) : (
        <>
          <TouchableOpacity style={styles.tombol} onPress={masuk}>
            <Text style={styles.teksTombol}>Masuk</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.tombol, styles.tombolGaris]} onPress={daftar}>
            <Text style={styles.teksGaris}>Daftar Akun</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.tombol, styles.tombolGaris]} onPress={masukGoogle}>
            <Text style={styles.teksGaris}>Masuk dengan Google</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={masukTamu}>
            <Text style={styles.tamu}>Masuk sebagai Tamu</Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );
};

export default Login;

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 24, backgroundColor: '#F1F5F9' },
  judul: { fontSize: 28, fontWeight: 'bold', textAlign: 'center', color: '#1E3A8A' },
  subjudul: { textAlign: 'center', color: '#64748B', marginBottom: 24 },
  input: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#CBD5E1', borderRadius: 10, padding: 14, marginBottom: 12 },
  tombol: { backgroundColor: '#2563EB', borderRadius: 10, padding: 14, alignItems: 'center', marginBottom: 12 },
  teksTombol: { color: '#fff', fontWeight: 'bold' },
  tombolGaris: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#2563EB' },
  teksGaris: { color: '#2563EB', fontWeight: 'bold' },
  tamu: { textAlign: 'center', color: '#64748B', marginTop: 8, textDecorationLine: 'underline' },
});