import { router } from 'expo-router';
import { Button, Text, View } from 'react-native';

export default function Register() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 24, marginBottom: 20 }}>
        Registro de Usuario
      </Text>

      <Text>Aquí irían los datos del usuario</Text>

      <View style={{ marginTop: 20 }}>
        <Button
          title="Registrar"
          onPress={() => router.replace('/')}
        />
      </View>
    </View>
  );
}
