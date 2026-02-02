import { router } from "expo-router";
import { Button, Text, View } from "react-native";

export default function Onboarding3() {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontSize: 22, marginBottom: 20 }}>
        ¿Listo para comenzar?
      </Text>
      <Button title="Registrarse" onPress={() => router.replace("/register")} />
    </View>
  );
}
