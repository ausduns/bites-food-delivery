import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from "react-native";
import { Link } from "expo-router";
import * as Haptics from "expo-haptics";
import { Ionicons } from "@expo/vector-icons";
import { theme } from "@/lib/theme";

const tap = () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

const pastOrders = [
  {
    id: "ORD-7654",
    restaurantName: "Burger Republic",
    date: "Yesterday",
    items: "The Republic Burger, Truffle Fries",
    total: "$22.98",
    status: "delivered",
  },
  {
    id: "ORD-7120",
    restaurantName: "Sakura House",
    date: "Jul 22",
    items: "Omakase Sushi Set, Matcha Latte",
    total: "$38.98",
    status: "delivered",
  },
  {
    id: "ORD-6891",
    restaurantName: "Green Bowl Co.",
    date: "Jul 20",
    items: "Goddess Bowl, Acai Power Bowl",
    total: "$27.98",
    status: "delivered",
  },
];

export default function OrdersScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Your Orders</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {/* Active order */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>ACTIVE</Text>
          <Link href="/tracking/ORD-8291" onPress={tap} asChild>
            <TouchableOpacity style={styles.activeCard}>
              <View style={styles.activeTop}>
                <View>
                  <Text style={styles.activeRestaurant}>Truffle & Thyme</Text>
                  <Text style={styles.activeId}>ORD-8291</Text>
                </View>
                <View style={styles.statusPill}>
                  <View style={styles.statusDot} />
                  <Text style={styles.statusText}>On the way</Text>
                </View>
              </View>

              {/* Progress bar */}
              <View style={styles.progressBg}>
                <View style={[styles.progressFill, { width: "65%" }]} />
              </View>

              <View style={styles.activeBottom}>
                <View style={styles.activeInfoRow}>
                  <Ionicons name="time-outline" size={14} color={theme.accent} />
                  <Text style={styles.activeInfoText}>
                    Arriving in 8-12 min
                  </Text>
                </View>
                <Text style={styles.activeInfoText}>12:45 PM</Text>
              </View>

              {/* Items */}
              <View style={styles.orderItems}>
                <Text style={styles.orderItemText}>
                  1× Truffle Mushroom Risotto
                </Text>
                <Text style={styles.orderItemText}>2× Burrata & Prosciutto</Text>
              </View>

              <View style={styles.orderTotal}>
                <Text style={styles.orderTotalLabel}>Total</Text>
                <Text style={styles.orderTotalValue}>$54.96</Text>
              </View>
            </TouchableOpacity>
          </Link>
        </View>

        {/* Past orders */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>PAST ORDERS</Text>
          {pastOrders.map((order) => (
            <TouchableOpacity key={order.id} style={styles.pastCard}>
              <View style={styles.pastTop}>
                <View>
                  <Text style={styles.pastRestaurant}>
                    {order.restaurantName}
                  </Text>
                  <Text style={styles.pastMeta}>
                    {order.date} · {order.id}
                  </Text>
                </View>
                <Ionicons
                  name="checkmark-circle"
                  size={20}
                  color={theme.accent}
                />
              </View>
              <Text style={styles.pastItems}>{order.items}</Text>
              <View style={styles.pastBottom}>
                <Text style={styles.pastTotal}>{order.total}</Text>
                <TouchableOpacity style={styles.reorderBtn}>
                  <Text style={styles.reorderText}>Reorder</Text>
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.bg },
  header: {
    paddingHorizontal: theme.spacing.lg,
    paddingTop: 56,
    paddingBottom: theme.spacing.md,
  },
  headerTitle: { fontSize: 24, fontWeight: "800", color: theme.cream },
  scroll: { paddingBottom: 100, paddingHorizontal: theme.spacing.lg },
  section: { marginBottom: theme.spacing.xl },
  sectionTitle: {
    fontSize: 12,
    fontWeight: "700",
    color: theme.creamAlpha(0.5),
    letterSpacing: 1,
    marginBottom: theme.spacing.md,
  },
  activeCard: {
    backgroundColor: theme.card,
    borderRadius: theme.radius.card,
    padding: theme.spacing.lg,
    borderWidth: 1,
    borderColor: theme.accentDeep + "30",
  },
  activeTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  activeRestaurant: { fontSize: 16, fontWeight: "800", color: theme.cream },
  activeId: { fontSize: 11, color: theme.creamAlpha(0.4), marginTop: 2 },
  statusPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: theme.accentDeep + "20",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: theme.radius.pill,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: theme.accentDeep,
  },
  statusText: { fontSize: 11, fontWeight: "700", color: theme.accentDeep },
  progressBg: {
    height: 3,
    backgroundColor: theme.chart1,
    borderRadius: 2,
    marginVertical: theme.spacing.lg,
  },
  progressFill: {
    height: 3,
    backgroundColor: theme.accentDeep,
    borderRadius: 2,
  },
  activeBottom: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: theme.spacing.md,
  },
  activeInfoRow: { flexDirection: "row", alignItems: "center", gap: 6 },
  activeInfoText: { fontSize: 12, color: theme.creamAlpha(0.6) },
  orderItems: {
    borderTopWidth: 1,
    borderTopColor: theme.chart1,
    paddingTop: theme.spacing.md,
    gap: 4,
  },
  orderItemText: { fontSize: 13, color: theme.creamAlpha(0.6) },
  orderTotal: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: theme.spacing.md,
    paddingTop: theme.spacing.md,
    borderTopWidth: 1,
    borderTopColor: theme.chart1,
  },
  orderTotalLabel: { fontSize: 14, fontWeight: "800", color: theme.cream },
  orderTotalValue: { fontSize: 14, fontWeight: "800", color: theme.cream },
  pastCard: {
    backgroundColor: theme.card,
    borderRadius: theme.radius.card,
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.md,
  },
  pastTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  pastRestaurant: { fontSize: 14, fontWeight: "700", color: theme.cream },
  pastMeta: { fontSize: 11, color: theme.creamAlpha(0.4), marginTop: 2 },
  pastItems: {
    fontSize: 12,
    color: theme.creamAlpha(0.5),
    marginTop: theme.spacing.md,
    paddingTop: theme.spacing.md,
    borderTopWidth: 1,
    borderTopColor: theme.chart1,
  },
  pastBottom: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: theme.spacing.md,
  },
  pastTotal: { fontSize: 14, fontWeight: "700", color: theme.cream },
  reorderBtn: {
    backgroundColor: theme.accentDeep + "20",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: theme.radius.pill,
  },
  reorderText: {
    fontSize: 12,
    fontWeight: "700",
    color: theme.accent,
  },
});
