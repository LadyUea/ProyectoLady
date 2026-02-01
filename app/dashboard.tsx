import { router } from 'expo-router';
import { Button, Text, View } from 'react-native';

export default function Dashboard() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 24, marginBottom: 20 }}>
        Dashboard (Zona protegida)
      </Text>

      <Text>Bienvenido/a al sistema</Text>

      <View style={{ marginTop: 20 }}>
        <Button
          title="Cerrar sesión"
          onPress={() => router.replace('/')}
        />
      </View>
    </View>
  );
}
