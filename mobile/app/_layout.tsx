import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { CartProvider } from "@/lib/CartContext";

export default function RootLayout() {
  return (
    <CartProvider>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: "#0f0d0b" },
          animation: "slide_from_right",
        }}
      >
        <Stack.Screen name="(tabs)" />
        <Stack.Screen
          name="restaurant/[id]"
          options={{ animation: "slide_from_bottom" }}
        />
        <Stack.Screen
          name="tracking/[id]"
          options={{ animation: "slide_from_right" }}
        />
      </Stack>
    </CartProvider>
  );
}
