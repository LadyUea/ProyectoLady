import { router } from "expo-router";
import { Button, Text, View } from "react-native";

export default function Onboarding1() {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontSize: 24, marginBottom: 20 }}>
        Bienvenido a ProyectoLady
      </Text>
      <Text style={{ marginBottom: 20 }}>
        Aprende y gestiona tu acceso fácilmente
      </Text>
      <Button title="Siguiente" onPress={() => router.push("/onboarding2")} />
    </View>
  );
}
