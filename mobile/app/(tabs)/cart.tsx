import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, TextInput } from "react-native";
import { Link } from "expo-router";
import * as Haptics from "expo-haptics";
import { Ionicons } from "@expo/vector-icons";
import { theme } from "@/lib/theme";
import { useCartContext } from "@/lib/CartContext";

const tap = () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

export default function CartScreen() {
  const {
    items,
    itemCount,
    updateQuantity,
    removeItem,
    subtotal,
    deliveryFee,
    total,
  } = useCartContext();

  if (items.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <View style={styles.emptyIcon}>
          <Ionicons name="receipt-outline" size={32} color={theme.creamAlpha(0.3)} />
        </View>
        <Text style={styles.emptyTitle}>Your cart is empty</Text>
        <Text style={styles.emptySub}>Add items from a restaurant to get started</Text>
        <Link href="/" onPress={tap} asChild>
          <TouchableOpacity style={styles.browseBtn}>
            <Text style={styles.browseBtnText}>Browse Restaurants</Text>
          </TouchableOpacity>
        </Link>
      </View>
    );
  }

  const restaurantName = items[0]?.restaurantName;

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Link href="/" onPress={tap}>
          <Ionicons name="chevron-back" size={24} color={theme.cream} />
        </Link>
        <View style={styles.headerInfo}>
          <Text style={styles.headerTitle}>Your Cart</Text>
          {restaurantName && (
            <Text style={styles.headerSub}>{restaurantName}</Text>
          )}
        </View>
        <View style={styles.countBadge}>
          <Text style={styles.countText}>
            {itemCount} item{itemCount !== 1 ? "s" : ""}
          </Text>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {/* Delivery info */}
        <View style={styles.deliveryInfo}>
          <View style={styles.deliveryRow}>
            <Ionicons name="time-outline" size={14} color={theme.accent} />
            <Text style={styles.deliveryText}>25-35 min</Text>
          </View>
          <View style={styles.deliveryRow}>
            <Ionicons name="bicycle" size={14} color={theme.accent} />
            <Text style={styles.deliveryText}>${deliveryFee.toFixed(2)} delivery</Text>
          </View>
        </View>

        {/* Items */}
        {items.map((item) => (
          <View key={item.id} style={styles.itemCard}>
            <Image source={{ uri: item.image }} style={styles.itemImg} />
            <View style={styles.itemInfo}>
              <Text style={styles.itemName}>{item.name}</Text>
              <Text style={styles.itemPrice}>
                ${(item.price * item.quantity).toFixed(2)}
              </Text>
            </View>
            <View style={styles.itemActions}>
              <TouchableOpacity onPress={() => removeItem(item.id)}>
                <Ionicons name="trash-outline" size={14} color={theme.creamAlpha(0.3)} />
              </TouchableOpacity>
              <View style={styles.qtyRow}>
                <TouchableOpacity
                  style={styles.qtyBtn}
                  onPress={() => updateQuantity(item.id, item.quantity - 1)}
                >
                  <Ionicons name="remove" size={12} color={theme.cream} />
                </TouchableOpacity>
                <Text style={styles.qtyText}>{item.quantity}</Text>
                <TouchableOpacity
                  style={styles.qtyBtn}
                  onPress={() => updateQuantity(item.id, item.quantity + 1)}
                >
                  <Ionicons name="add" size={12} color={theme.cream} />
                </TouchableOpacity>
              </View>
            </View>
          </View>
        ))}

        {/* Special instructions */}
        <TextInput
          style={styles.instructions}
          placeholder="Special instructions for the restaurant..."
          placeholderTextColor={theme.creamAlpha(0.3)}
          multiline
          numberOfLines={2}
        />

        {/* Totals */}
        <View style={styles.totals}>
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Subtotal</Text>
            <Text style={styles.totalValue}>${subtotal.toFixed(2)}</Text>
          </View>
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Delivery Fee</Text>
            <Text style={styles.totalValue}>${deliveryFee.toFixed(2)}</Text>
          </View>
          <View style={[styles.totalRow, styles.totalFinal]}>
            <Text style={styles.totalLabelBold}>Total</Text>
            <Text style={styles.totalValueBold}>${total.toFixed(2)}</Text>
          </View>
        </View>
      </ScrollView>

      {/* Checkout button */}
      <View style={styles.checkoutWrap}>
        <Link href="/tracking/ORD-8291" asChild>
          <TouchableOpacity style={styles.checkoutBtn} onPress={tap}>
            <Ionicons name="card" size={20} color="#fff" />
            <Text style={styles.checkoutText}>
              Place Order · ${total.toFixed(2)}
            </Text>
          </TouchableOpacity>
        </Link>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.bg },
  emptyContainer: {
    flex: 1,
    backgroundColor: theme.bg,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  emptyIcon: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: theme.card,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },
  emptyTitle: { fontSize: 20, fontWeight: "800", color: theme.cream },
  emptySub: { fontSize: 13, color: theme.creamAlpha(0.5), marginTop: 4 },
  browseBtn: {
    marginTop: 20,
    backgroundColor: theme.accentDeep,
    paddingHorizontal: 28,
    paddingVertical: 12,
    borderRadius: theme.radius.pill,
  },
  browseBtnText: { color: "#fff", fontWeight: "700", fontSize: 14 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: theme.spacing.lg,
    paddingTop: 56,
    paddingBottom: theme.spacing.md,
    gap: 12,
  },
  headerInfo: { flex: 1 },
  headerTitle: { fontSize: 18, fontWeight: "800", color: theme.cream },
  headerSub: { fontSize: 12, color: theme.creamAlpha(0.5) },
  countBadge: {
    backgroundColor: theme.card,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: theme.radius.pill,
  },
  countText: { fontSize: 11, color: theme.creamAlpha(0.6), fontWeight: "600" },
  scroll: { paddingBottom: 120, paddingHorizontal: theme.spacing.lg },
  deliveryInfo: {
    flexDirection: "row",
    gap: 16,
    backgroundColor: theme.card,
    borderRadius: theme.radius.md,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.lg,
  },
  deliveryRow: { flexDirection: "row", alignItems: "center", gap: 6 },
  deliveryText: { fontSize: 12, color: theme.creamAlpha(0.7) },
  itemCard: {
    flexDirection: "row",
    backgroundColor: theme.card,
    borderRadius: theme.radius.card,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
    alignItems: "center",
  },
  itemImg: {
    width: 64,
    height: 64,
    borderRadius: theme.radius.md,
    backgroundColor: theme.chart1,
  },
  itemInfo: { flex: 1, marginLeft: theme.spacing.md, justifyContent: "center" },
  itemName: { fontSize: 13, fontWeight: "700", color: theme.cream },
  itemPrice: { fontSize: 14, fontWeight: "700", color: theme.accent, marginTop: 2 },
  itemActions: { alignItems: "flex-end", justifyContent: "space-between", height: 64 },
  qtyRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: theme.muted,
    borderRadius: theme.radius.pill,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  qtyBtn: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  qtyText: { fontSize: 13, fontWeight: "700", color: theme.cream, minWidth: 16, textAlign: "center" },
  instructions: {
    backgroundColor: theme.card,
    borderWidth: 1,
    borderColor: theme.chart1,
    borderRadius: theme.radius.md,
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: 10,
    fontSize: 13,
    color: theme.cream,
    marginBottom: theme.spacing.lg,
    minHeight: 60,
  },
  totals: {
    backgroundColor: theme.card,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.lg,
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  totalLabel: { fontSize: 13, color: theme.creamAlpha(0.7) },
  totalValue: { fontSize: 13, color: theme.creamAlpha(0.7) },
  totalFinal: {
    borderTopWidth: 1,
    borderTopColor: theme.chart1,
    paddingTop: 12,
    marginTop: 4,
  },
  totalLabelBold: { fontSize: 16, fontWeight: "800", color: theme.cream },
  totalValueBold: { fontSize: 16, fontWeight: "800", color: theme.cream },
  checkoutWrap: {
    position: "absolute",
    bottom: 16,
    left: 0,
    right: 0,
    paddingHorizontal: theme.spacing.lg,
  },
  checkoutBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: theme.accentDeep,
    borderRadius: theme.radius.lg,
    paddingVertical: 16,
  },
  checkoutText: { fontSize: 16, fontWeight: "800", color: "#fff" },
});
