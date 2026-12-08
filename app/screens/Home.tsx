import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { NavigationProp } from '@react-navigation/native';
import { FIREBASE_AUTH } from '../../FirebaseConfig';
 
interface RouterProps {
  navigation: NavigationProp<any, any>;
}
 
const Home = ({ navigation }: RouterProps) => {
  const user = FIREBASE_AUTH.currentUser;
 
  return (
    <View style={styles.container}>
      <Text style={styles.judul}>Halo, {user?.email ?? 'Tamu'}!</Text>
      <Button title="Lihat Detail" onPress={() => navigation.navigate('detail')} />
      <Button title="Logout" color="#DC2626" onPress={() => FIREBASE_AUTH.signOut()} />
    </View>
  );
};
 
export default Home;
 
const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 24, gap: 12 },
  judul: { fontSize: 20, fontWeight: 'bold', textAlign: 'center' },
});
