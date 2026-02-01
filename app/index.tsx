import { router } from 'expo-router';
import { Button, Text, View } from 'react-native';

export default function Login() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 24, marginBottom: 20 }}>Login</Text>

      <Button
        title="Ingresar"
        onPress={() => router.push('/dashboard')}
      />

      <View style={{ marginTop: 10 }}>
        <Button
          title="Registrarse"
          onPress={() => router.push('/register')}
        />
      </View>
    </View>
  );
}
