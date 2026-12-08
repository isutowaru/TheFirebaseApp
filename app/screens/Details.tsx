import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { FIREBASE_AUTH } from '../../FirebaseConfig';
 
const Details = () => {
  const user = FIREBASE_AUTH.currentUser;
 
  return (
    <View style={styles.container}>
      <View style={styles.kartu}>
        <Text style={styles.label}>Email</Text>
        <Text>{user?.email ?? '-'}</Text>
        <Text style={styles.label}>Metode Login</Text>
        <Text>{user?.isAnonymous ? 'Tamu (Anonymous)'
          : user?.providerData[0]?.providerId === 'google.com' ? 'Google' : 'Email/Password'}</Text>
        <Text style={styles.label}>User ID</Text>
        <Text>{user?.uid}</Text>
      </View>
    </View>
  );
};
 
export default Details;
 
const styles = StyleSheet.create({
  container: { flex: 1, padding: 24 },
  kartu: { backgroundColor: '#fff', borderRadius: 12, padding: 16 },
  label: { fontWeight: 'bold', marginTop: 10 },
});
 