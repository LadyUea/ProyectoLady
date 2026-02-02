import { router } from "expo-router";
import { Button, Text, View } from "react-native";

export default function Onboarding2() {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontSize: 22, marginBottom: 20 }}>
        Beneficios de la app
      </Text>
      <Text style={{ marginBottom: 20 }}>
        Seguridad, control y validaciones avanzadas
      </Text>
      <Button title="Siguiente" onPress={() => router.push("/onboarding3")} />
      <Button title="Atrás" onPress={() => router.back()} />
    </View>
  );
}