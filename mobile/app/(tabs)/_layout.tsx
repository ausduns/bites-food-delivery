import { Tabs } from "expo-router";
import { StyleSheet, View, Text, Platform, BlurView } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useCartContext } from "@/lib/CartContext";
import { theme } from "@/lib/theme";
import { platform, icon } from "@/platform";

function TabIcon({
  ionicon,
  label,
  color,
  focused,
  badge,
}: {
  ionicon: string;
  label: string;
  color: string;
  focused: boolean;
  badge?: number;
}) {
  return (
    <View style={styles.tabItem}>
      <View style={styles.iconWrap}>
        <Ionicons name={ionicon as any} size={24} color={color} />
        {badge ? (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{badge}</Text>
          </View>
        ) : null}
      </View>
      <Text
        style={[
          styles.tabLabel,
          { color: focused ? theme.accentDeep : theme.creamAlpha(0.4) },
        ]}
      >
        {label}
      </Text>
    </View>
  );
}

export default function TabLayout() {
  const { itemCount } = useCartContext();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarShowLabel: false,
        tabBarActiveTintColor: theme.accentDeep,
        tabBarInactiveTintColor: theme.creamAlpha(0.4),
        tabBarBackground:
          Platform.OS === "ios"
            ? () => (
                <BlurView
                  intensity={80}
                  tint="dark"
                  style={StyleSheet.absoluteFill}
                />
              )
            : undefined,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          tabBarIcon: ({ color, focused }) => (
            <TabIcon
              ionicon={icon("compass")}
              label="Discover"
              color={color}
              focused={focused}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          tabBarIcon: ({ color, focused }) => (
            <TabIcon
              ionicon={icon("search")}
              label="Search"
              color={color}
              focused={focused}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="cart"
        options={{
          tabBarIcon: ({ color, focused }) => (
            <TabIcon
              ionicon={icon("cart")}
              label="Cart"
              color={color}
              focused={focused}
              badge={itemCount || undefined}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="orders"
        options={{
          tabBarIcon: ({ color, focused }) => (
            <TabIcon
              ionicon={icon("location")}
              label="Orders"
              color={color}
              focused={focused}
            />
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor:
      Platform.OS === "ios" ? "transparent" : theme.card,
    borderTopColor: Platform.OS === "ios" ? "transparent" : theme.chart1,
    borderTopWidth: Platform.OS === "ios" ? 0 : 1,
    height: platform.tabBarHeight,
    paddingBottom: platform.tabBarPaddingBottom,
    paddingTop: 8,
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
  },
  tabItem: {
    alignItems: "center",
    justifyContent: "center",
    gap: 2,
  },
  iconWrap: {
    position: "relative",
  },
  tabLabel: {
    fontSize: 10,
    fontWeight: "600",
  },
  badge: {
    position: "absolute",
    top: -4,
    right: -8,
    backgroundColor: theme.accentDeep,
    borderRadius: 10,
    minWidth: 16,
    height: 16,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 4,
  },
  badgeText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "700",
  },
});
