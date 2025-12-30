// app/animations/_layout.tsx
import { Stack } from "expo-router";

export default function AnimationsLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        // headerTitle: "Анимации",
        // headerBackTitle: "Назад",
        headerTintColor: "#0066FF",
        headerStyle: { backgroundColor: "#F8F9FA" },
      }}
    >
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="carousel" options={{ headerShown: false }} />
      {/* Остальные экраны автоматически подхватятся */}
    </Stack>
  );
}
