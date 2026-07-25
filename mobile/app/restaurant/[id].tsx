import { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
} from "react-native";
import { useLocalSearchParams, Link, router } from "expo-router";
import * as Haptics from "expo-haptics";
import { Ionicons } from "@expo/vector-icons";
import { theme } from "@/lib/theme";
import { useCartContext } from "@/lib/CartContext";
import { restaurants, menuItems } from "@/data";

const { width: SCREEN_WIDTH } = Dimensions.get("window");
const menuCategories = ["Popular", "Starters", "Mains", "Desserts", "Drinks"];

const tap = () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
const addHaptic = () =>
  Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

export default function RestaurantScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const restaurant = restaurants.find((r) => r.id === id);
  const { addItem, items } = useCartContext();
  const [activeCategory, setActiveCategory] = useState("Popular");
  const [addedIds, setAddedIds] = useState<Set<string>>(new Set());

  if (!restaurant) {
    return (
      <View style={styles.notFound}>
        <Text style={styles.notFoundText}>Restaurant not found</Text>
      </View>
    );
  }

  const menu = menuItems[id] || [];
  const filtered = menu.filter((i) => i.category === activeCategory);
  const cartFromHere = items.filter((i) => i.restaurantId === id);
  const cartCount = cartFromHere.reduce((acc, i) => acc + i.quantity, 0);

  const handleAdd = (item: (typeof menu)[0]) => {
    addHaptic();
    addItem(item, restaurant.id, restaurant.name);
    setAddedIds((prev) => {
      const next = new Set(prev);
      next.add(item.id);
      setTimeout(() => {
        setAddedIds((p) => {
          const n = new Set(p);
          n.delete(item.id);
          return n;
        });
      }, 600);
      return next;
    });
  };

  return (
    <View style={styles.container}>
      {/* Hero image */}
      <View style={styles.hero}>
        <Image source={{ uri: restaurant.image }} style={styles.heroImg} />
        <View style={styles.heroOverlay} />

        {/* Back button */}
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => router.back()}
        >
          <Ionicons name="chevron-back" size={22} color="#fff" />
        </TouchableOpacity>

        {/* Info */}
        <View style={styles.heroContent}>
          <Text style={styles.heroName}>{restaurant.name}</Text>
          <Text style={styles.heroCuisine}>
            {restaurant.categories
              .map((c) => c.charAt(0).toUpperCase() + c.slice(1))
              .join(" · ")}
          </Text>
        </View>

        {/* Stats bar */}
        <View style={styles.heroStats}>
          <View style={styles.heroStat}>
            <Ionicons name="star" size={13} color={theme.chart3} />
            <Text style={styles.heroStatText}>
              {restaurant.rating} ({restaurant.reviewCount.toLocaleString()})
            </Text>
          </View>
          <View style={styles.heroStat}>
            <Ionicons name="time-outline" size={13} color="#fff" />
            <Text style={styles.heroStatText}>{restaurant.deliveryTime}</Text>
          </View>
          <View style={styles.heroStat}>
            <Ionicons name="bicycle" size={13} color="#fff" />
            <Text style={styles.heroStatText}>{restaurant.deliveryFee}</Text>
          </View>
          <TouchableOpacity style={styles.infoBtn}>
            <Ionicons name="information-circle-outline" size={16} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Menu category tabs */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.catScroll}
        contentContainerStyle={styles.catInner}
      >
        {menuCategories.map((cat) => (
          <TouchableOpacity
            key={cat}
            onPress={() => {
              tap();
              setActiveCategory(cat);
            }}
            style={[
              styles.catPill,
              activeCategory === cat && styles.catPillActive,
            ]}
          >
            <Text
              style={[
                styles.catText,
                activeCategory === cat && styles.catTextActive,
              ]}
            >
              {cat}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Menu items */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.menuScroll}
      >
        {filtered.map((item) => (
          <View key={item.id} style={styles.menuItem}>
            <Image source={{ uri: item.image }} style={styles.menuImg} />
            <View style={styles.menuInfo}>
              <Text style={styles.menuName}>{item.name}</Text>
              <Text style={styles.menuDesc} numberOfLines={2}>
                {item.description}
              </Text>
              <View style={styles.menuBottom}>
                <Text style={styles.menuPrice}>
                  ${item.price.toFixed(2)}
                </Text>
                <TouchableOpacity
                  style={[
                    styles.addBtn,
                    addedIds.has(item.id) && styles.addBtnDone,
                  ]}
                  onPress={() => handleAdd(item)}
                >
                  <Ionicons
                    name={addedIds.has(item.id) ? "checkmark" : "add"}
                    size={16}
                    color="#fff"
                  />
                </TouchableOpacity>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Sticky cart bar */}
      {cartCount > 0 && (
        <View style={styles.cartBar}>
          <Link href="/cart" onPress={tap} asChild>
            <TouchableOpacity style={styles.cartBarInner}>
              <View style={styles.cartBarBadge}>
                <Text style={styles.cartBarBadgeText}>{cartCount}</Text>
              </View>
              <Text style={styles.cartBarLabel}>View Cart</Text>
              <Ionicons name="cart" size={20} color="#fff" style={styles.cartBarIcon} />
            </TouchableOpacity>
          </Link>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.bg },
  notFound: {
    flex: 1,
    backgroundColor: theme.bg,
    justifyContent: "center",
    alignItems: "center",
  },
  notFoundText: { color: theme.creamAlpha(0.5), fontSize: 16 },
  hero: {
    height: 260,
    position: "relative",
  },
  heroImg: {
    width: SCREEN_WIDTH,
    height: 260,
    position: "absolute",
  },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.45)",
  },
  backBtn: {
    position: "absolute",
    top: 56,
    left: 16,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
  },
  heroContent: {
    position: "absolute",
    top: 56,
    left: 0,
    right: 0,
    alignItems: "center",
  },
  heroName: {
    fontSize: 22,
    fontWeight: "800",
    color: "#fff",
    textShadowColor: "rgba(0,0,0,0.5)",
    textShadowRadius: 8,
  },
  heroCuisine: {
    fontSize: 13,
    color: "rgba(255,255,255,0.8)",
    marginTop: 4,
  },
  heroStats: {
    position: "absolute",
    bottom: 16,
    left: 16,
    right: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  heroStat: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "rgba(0,0,0,0.5)",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: theme.radius.sm,
  },
  heroStatText: { fontSize: 12, color: "#fff" },
  infoBtn: {
    marginLeft: "auto",
    backgroundColor: "rgba(0,0,0,0.5)",
    padding: 8,
    borderRadius: theme.radius.sm,
  },
  catScroll: {
    maxHeight: 48,
    borderBottomWidth: 1,
    borderBottomColor: theme.chart1,
    backgroundColor: theme.bg,
  },
  catInner: { paddingHorizontal: theme.spacing.lg, gap: 6, alignItems: "center" },
  catPill: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: theme.radius.pill,
  },
  catPillActive: { backgroundColor: theme.accentDeep },
  catText: { fontSize: 13, fontWeight: "500", color: theme.creamAlpha(0.6) },
  catTextActive: { color: "#fff" },
  menuScroll: { padding: theme.spacing.lg, paddingBottom: 100, gap: 12 },
  menuItem: {
    flexDirection: "row",
    backgroundColor: theme.card,
    borderRadius: theme.radius.card,
    padding: theme.spacing.md,
    alignItems: "center",
  },
  menuImg: {
    width: 80,
    height: 80,
    borderRadius: theme.radius.md,
    backgroundColor: theme.chart1,
  },
  menuInfo: { flex: 1, marginLeft: theme.spacing.md, justifyContent: "center" },
  menuName: { fontSize: 13, fontWeight: "700", color: theme.cream },
  menuDesc: { fontSize: 11, color: theme.creamAlpha(0.5), marginTop: 2, lineHeight: 15 },
  menuBottom: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 8,
  },
  menuPrice: { fontSize: 16, fontWeight: "800", color: theme.accent },
  addBtn: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: theme.accentDeep,
    justifyContent: "center",
    alignItems: "center",
  },
  addBtnDone: { backgroundColor: "#22c55e" },
  cartBar: {
    position: "absolute",
    bottom: 16,
    left: 0,
    right: 0,
    paddingHorizontal: theme.spacing.lg,
  },
  cartBarInner: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: theme.accentDeep,
    borderRadius: theme.radius.lg,
    paddingVertical: 14,
    paddingHorizontal: theme.spacing.xl,
  },
  cartBarBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "rgba(255,255,255,0.2)",
    justifyContent: "center",
    alignItems: "center",
  },
  cartBarBadgeText: { color: "#fff", fontWeight: "800", fontSize: 13 },
  cartBarLabel: {
    flex: 1,
    color: "#fff",
    fontWeight: "800",
    fontSize: 16,
    marginLeft: 12,
  },
  cartBarIcon: { marginLeft: "auto" },
});
