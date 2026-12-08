import { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { onAuthStateChanged, User } from 'firebase/auth';
import { FIREBASE_AUTH } from './FirebaseConfig';
import Login from './app/screens/Login';
import Home from './app/screens/Home';
import Details from './app/screens/Details';
 
const Stack = createNativeStackNavigator();
 
export default function App() {
  const [user, setUser] = useState<User | null>(null);
 
  useEffect(() => {
    // dipanggil setiap status login berubah
    return onAuthStateChanged(FIREBASE_AUTH, setUser);
  }, []);
 
  return (
    <NavigationContainer>
      <Stack.Navigator>
        {user ? (
          <>
            <Stack.Screen name="home" component={Home} options={{ title: 'Beranda' }} />
            <Stack.Screen name="detail" component={Details} options={{ title: 'Detail Akun' }} />
          </>
        ) : (
          <Stack.Screen name="login" component={Login} options={{ headerShown: false }} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
