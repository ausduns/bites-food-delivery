import { useEffect, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Animated,
  Platform,
} from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { theme } from "@/lib/theme";
import { platform, icon } from "@/platform";

const steps = [
  { key: "confirmed", label: "Order Confirmed", time: "12:05 PM", done: true },
  { key: "preparing", label: "Preparing", time: "12:10 PM", done: true },
  {
    key: "on-the-way",
    label: "On the Way",
    time: "12:45 PM",
    done: false,
    current: true,
  },
  {
    key: "delivered",
    label: "Delivered",
    time: "~12:55 PM",
    done: false,
  },
];

const deliveryPerson = {
  name: "Marcus",
  rating: 4.9,
  vehicle: "Bicycle",
  image:
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face",
};

function PulseDot() {
  const anim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(anim, {
          toValue: 0.4,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(anim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, []);

  return (
    <Animated.View
      style={[
        styles.pulseDot,
        { opacity: anim, transform: [{ scale: anim }] },
      ]}
    />
  );
}

export default function TrackingScreen() {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons
            name={icon("back") as any}
            size={24}
            color={theme.cream}
          />
        </TouchableOpacity>
        <View style={styles.headerInfo}>
          <Text style={styles.headerTitle}>Track Order</Text>
          <Text style={styles.headerSub}>ORD-8291</Text>
        </View>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        {/* Map placeholder */}
        <View style={styles.map}>
          {/* Road lines */}
          <View
            style={[
              styles.road,
              { left: "25%", top: 0, height: "100%", width: 1 },
            ]}
          />
          <View
            style={[
              styles.road,
              { left: "50%", top: 0, height: "100%", width: 1 },
            ]}
          />
          <View
            style={[
              styles.road,
              { left: "75%", top: 0, height: "100%", width: 1 },
            ]}
          />
          <View
            style={[
              styles.road,
              { left: 0, top: "33%", height: 1, width: "100%" },
            ]}
          />
          <View
            style={[
              styles.road,
              { left: 0, top: "66%", height: 1, width: "100%" },
            ]}
          />

          {/* Restaurant marker */}
          <View style={[styles.markerWrap, { bottom: 30, left: 30 }]}>
            <View style={styles.restaurantMarker}>
              <Ionicons name={icon("location", true) as any} size={14} color="#fff" />
            </View>
            <Text style={styles.markerLabel}>Truffle & Thyme</Text>
          </View>

          {/* Delivery bike */}
          <View style={[styles.markerWrap, { top: 50, right: 40 }]}>
            <View style={styles.bikeMarker}>
              <Ionicons name={icon("bicycle") as any} size={14} color="#fff" />
            </View>
            <Text style={styles.markerLabel}>Marcus</Text>
          </View>

          {/* Home marker */}
          <View style={[styles.markerWrap, { bottom: 16, right: 16 }]}>
            <View style={styles.homeMarker}>
              <Ionicons name={icon("location") as any} size={14} color={theme.cream} />
            </View>
            <Text style={styles.markerLabel}>You</Text>
          </View>

          {/* Animated pulse at current position */}
          <View style={{ position: "absolute", top: 54, right: 44 }}>
            <PulseDot />
          </View>
        </View>

        {/* Delivery person */}
        <View style={styles.driverCard}>
          <Image
            source={{ uri: deliveryPerson.image }}
            style={styles.driverImg}
          />
          <View style={styles.driverInfo}>
            <Text style={styles.driverName}>{deliveryPerson.name}</Text>
            <View style={styles.driverMeta}>
              <Ionicons
                name={icon("star") as any}
                size={11}
                color={theme.chart3}
              />
              <Text style={styles.driverMetaText}>
                {deliveryPerson.rating} · {deliveryPerson.vehicle}
              </Text>
            </View>
          </View>
          <View style={styles.driverActions}>
            <TouchableOpacity style={styles.driverBtn}>
              <Ionicons
                name={icon("chat") as any}
                size={18}
                color={theme.creamAlpha(0.6)}
              />
            </TouchableOpacity>
            <TouchableOpacity style={[styles.driverBtn, styles.callBtn]}>
              <Ionicons
                name={icon("call") as any}
                size={18}
                color="#fff"
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* ETA */}
        <View style={styles.eta}>
          <Ionicons
            name={icon("time") as any}
            size={20}
            color={theme.accentDeep}
          />
          <View style={styles.etaInfo}>
            <Text style={styles.etaTitle}>Arriving in 8-12 min</Text>
            <Text style={styles.etaSub}>Estimated by 12:45 PM</Text>
          </View>
        </View>

        {/* Timeline */}
        <View style={styles.timeline}>
          <Text style={styles.sectionTitle}>ORDER STATUS</Text>
          {steps.map((step, i) => (
            <View key={step.key} style={styles.timelineStep}>
              {/* Line */}
              {i < steps.length - 1 && (
                <View
                  style={[
                    styles.timelineLine,
                    {
                      backgroundColor: step.done
                        ? theme.accentDeep
                        : theme.chart1,
                    },
                  ]}
                />
              )}

              {/* Icon */}
              <View style={styles.timelineIcon}>
                {step.done ? (
                  <Ionicons
                    name={icon("checkmark") as any}
                    size={22}
                    color={theme.accentDeep}
                  />
                ) : step.current ? (
                  <PulseDot />
                ) : (
                  <View style={styles.emptyDot} />
                )}
              </View>

              {/* Content */}
              <View style={styles.timelineContent}>
                <Text
                  style={[
                    styles.timelineLabel,
                    {
                      color:
                        step.done || step.current
                          ? theme.cream
                          : theme.creamAlpha(0.3),
                    },
                  ]}
                >
                  {step.label}
                </Text>
                <Text style={styles.timelineTime}>{step.time}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Order summary */}
        <View style={styles.summary}>
          <Text style={styles.summaryTitle}>Order Summary</Text>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>
              1× Truffle Mushroom Risotto
            </Text>
            <Text style={styles.summaryValue}>$18.99</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>2× Burrata & Prosciutto</Text>
            <Text style={styles.summaryValue}>$33.98</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Delivery Fee</Text>
            <Text style={styles.summaryValue}>$1.99</Text>
          </View>
          <View style={[styles.summaryRow, styles.summaryTotal]}>
            <Text style={styles.summaryTotalLabel}>Total</Text>
            <Text style={styles.summaryTotalValue}>$54.96</Text>
          </View>
        </View>

        {/* Rate button */}
        <TouchableOpacity style={styles.rateBtn}>
          <Ionicons
            name={icon("star") as any}
            size={18}
            color={theme.creamAlpha(0.6)}
          />
          <Text style={styles.rateText}>Rate Your Order</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.bg },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: theme.spacing.lg,
    paddingTop: platform.headerTopPadding,
    paddingBottom: theme.spacing.md,
    gap: 12,
  },
  headerInfo: { flex: 1 },
  headerTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: theme.cream,
    fontFamily: platform.headingFont,
  },
  headerSub: { fontSize: 12, color: theme.creamAlpha(0.5) },
  scroll: { paddingBottom: 100, paddingHorizontal: theme.spacing.lg },
  map: {
    height: 180,
    backgroundColor: theme.chart1,
    borderRadius: platform.cardRadius,
    marginBottom: theme.spacing.lg,
    position: "relative",
    overflow: "hidden",
  },
  road: { position: "absolute", backgroundColor: theme.creamAlpha(0.1) },
  markerWrap: { position: "absolute", alignItems: "center" },
  restaurantMarker: {
    backgroundColor: theme.accent,
    padding: 6,
    borderRadius: Platform.OS === "ios" ? 12 : 6,
  },
  bikeMarker: {
    backgroundColor: theme.chart2,
    padding: 6,
    borderRadius: Platform.OS === "ios" ? 12 : 6,
  },
  homeMarker: {
    backgroundColor: theme.creamAlpha(0.15),
    padding: 6,
    borderRadius: Platform.OS === "ios" ? 12 : 6,
  },
  markerLabel: {
    fontSize: 9,
    color: theme.creamAlpha(0.6),
    fontWeight: "600",
    marginTop: 2,
  },
  pulseDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: theme.accentDeep,
  },
  driverCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: theme.card,
    borderRadius: platform.cardRadius,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.lg,
    ...platform.cardShadow,
  },
  driverImg: {
    width: 44,
    height: 44,
    borderRadius: Platform.OS === "ios" ? 22 : 8,
    backgroundColor: theme.chart1,
  },
  driverInfo: { flex: 1, marginLeft: theme.spacing.md },
  driverName: {
    fontSize: 14,
    fontWeight: "700",
    color: theme.cream,
    fontFamily: platform.headingFont,
  },
  driverMeta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginTop: 2,
  },
  driverMetaText: { fontSize: 11, color: theme.creamAlpha(0.5) },
  driverActions: { flexDirection: "row", gap: 8 },
  driverBtn: {
    width: 38,
    height: 38,
    borderRadius: Platform.OS === "ios" ? 19 : 8,
    backgroundColor: theme.chart1,
    justifyContent: "center",
    alignItems: "center",
  },
  callBtn: { backgroundColor: theme.accentDeep },
  eta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: theme.accentDeep + "15",
    borderWidth: 1,
    borderColor: theme.accentDeep + "25",
    borderRadius: platform.mdRadius,
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.xl,
  },
  etaInfo: { flex: 1 },
  etaTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: theme.cream,
    fontFamily: platform.headingFont,
  },
  etaSub: { fontSize: 12, color: theme.creamAlpha(0.5), marginTop: 1 },
  timeline: { marginBottom: theme.spacing.xl },
  sectionTitle: {
    fontSize: 12,
    fontWeight: "700",
    color: theme.creamAlpha(0.5),
    letterSpacing: 1,
    marginBottom: theme.spacing.lg,
    fontFamily: platform.bodyFont,
  },
  timelineStep: {
    flexDirection: "row",
    paddingLeft: 4,
    paddingBottom: 32,
    position: "relative",
  },
  timelineLine: {
    position: "absolute",
    left: 15,
    top: 24,
    width: 2,
    bottom: -8,
  },
  timelineIcon: {
    width: 30,
    height: 30,
    justifyContent: "center",
    alignItems: "center",
    marginRight: theme.spacing.md,
  },
  emptyDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: theme.chart1,
  },
  timelineContent: { flex: 1 },
  timelineLabel: {
    fontSize: 14,
    fontWeight: "600",
    fontFamily: platform.bodyFont,
  },
  timelineTime: { fontSize: 11, color: theme.creamAlpha(0.4), marginTop: 2 },
  summary: {
    backgroundColor: theme.card,
    borderRadius: platform.cardRadius,
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.lg,
    ...platform.cardShadow,
  },
  summaryTitle: {
    fontSize: 14,
    fontWeight: "800",
    color: theme.cream,
    marginBottom: theme.spacing.md,
    fontFamily: platform.headingFont,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  summaryLabel: { fontSize: 13, color: theme.creamAlpha(0.6) },
  summaryValue: { fontSize: 13, color: theme.creamAlpha(0.6) },
  summaryTotal: {
    borderTopWidth: 1,
    borderTopColor: theme.chart1,
    paddingTop: 12,
    marginTop: 4,
  },
  summaryTotalLabel: {
    fontSize: 14,
    fontWeight: "800",
    color: theme.cream,
    fontFamily: platform.headingFont,
  },
  summaryTotalValue: {
    fontSize: 14,
    fontWeight: "800",
    color: theme.cream,
    fontFamily: platform.headingFont,
  },
  rateBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: theme.card,
    borderWidth: 1,
    borderColor: theme.chart1,
    borderRadius: platform.mdRadius,
    paddingVertical: 16,
  },
  rateText: {
    fontSize: 14,
    fontWeight: "700",
    color: theme.creamAlpha(0.6),
  },
});
