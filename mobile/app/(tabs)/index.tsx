import { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
  Platform,
} from "react-native";
import { Link } from "expo-router";
import * as Haptics from "expo-haptics";
import { Ionicons } from "@expo/vector-icons";
import { theme } from "@/lib/theme";
import { platform, icon } from "@/platform";
import { categories, restaurants } from "@/data";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

const tap = () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

export default function DiscoverScreen() {
  const [selected, setSelected] = useState<string | null>(null);
  const filtered = selected
    ? restaurants.filter((r) => r.categories.includes(selected))
    : restaurants;
  const featured = filtered.filter((r) => r.isPromoted);
  const nearby = filtered.filter((r) => !r.isPromoted);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          {platform.useLargeTitles ? (
            <>
              <Text style={styles.largeTitle}>
                What are you{" "}
                <Text style={styles.largeTitleAccent}>craving</Text>?
              </Text>
              <Text style={styles.headerLabel}>Deliver to 42 Sunset Blvd</Text>
            </>
          ) : (
            <>
              <Text style={styles.headerLabel}>Deliver to</Text>
              <View style={styles.locationRow}>
                <Ionicons
                  name={icon("location") as any}
                  size={14}
                  color={theme.accentDeep}
                />
                <Text style={styles.location}>42 Sunset Blvd</Text>
                <Ionicons
                  name={icon("down") as any}
                  size={14}
                  color={theme.creamAlpha(0.4)}
                />
              </View>
            </>
          )}
        </View>
        <Image
          source={{
            uri: "https://images.unsplash.com/photo-1633409361618-c73427e4e206?w=40&h=40&fit=crop&crop=face",
          }}
          style={styles.avatar}
        />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        {/* Hero (Android only — iOS uses large title) */}
        {!platform.useLargeTitles && (
          <View style={styles.heroSection}>
            <Text style={styles.hero}>
              What are you{" "}
              <Text style={styles.heroAccent}>craving</Text> today?
            </Text>
          </View>
        )}

        {/* Category pills */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.pillsScroll}
          contentContainerStyle={styles.pillsInner}
        >
          {categories.map((cat) => {
            const isActive = selected === cat.id;
            return (
              <TouchableOpacity
                key={cat.id}
                onPress={() => {
                  tap();
                  setSelected(isActive ? null : cat.id);
                }}
                style={[
                  styles.pill,
                  platform.categoryChip,
                  isActive && styles.pillActive,
                ]}
              >
                <Text style={styles.pillIcon}>{cat.icon}</Text>
                <Text
                  style={[
                    styles.pillText,
                    isActive && styles.pillTextActive,
                  ]}
                >
                  {cat.name}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Featured */}
        {featured.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Popular Now</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.featuredInner}
            >
              {featured.map((r) => (
                <Link
                  key={r.id}
                  href={`/restaurant/${r.id}`}
                  onPress={tap}
                  asChild
                >
                  <TouchableOpacity style={styles.featuredCard}>
                    <Image
                      source={{ uri: r.image }}
                      style={styles.featuredImg}
                    />
                    <View style={styles.featuredOverlay} />
                    {r.promotion && (
                      <View style={styles.promoBadge}>
                        <Text style={styles.promoText}>{r.promotion}</Text>
                      </View>
                    )}
                    <View style={styles.featuredContent}>
                      <Text style={styles.featuredName}>{r.name}</Text>
                      <View style={styles.stats}>
                        <Ionicons
                          name={icon("star") as any}
                          size={12}
                          color={theme.chart3}
                        />
                        <Text style={styles.statText}>{r.rating}</Text>
                        <Ionicons
                          name={icon("time") as any}
                          size={12}
                          color={theme.creamAlpha(0.6)}
                        />
                        <Text style={styles.statText}>{r.deliveryTime}</Text>
                        <Ionicons
                          name={icon("bicycle") as any}
                          size={12}
                          color={theme.creamAlpha(0.6)}
                        />
                        <Text style={styles.statText}>{r.deliveryFee}</Text>
                      </View>
                    </View>
                  </TouchableOpacity>
                </Link>
              ))}
            </ScrollView>
          </View>
        )}

        {/* Nearby */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>
              {selected ? "Results" : "Nearby"}
            </Text>
            <Text style={styles.sectionCount}>{nearby.length} places</Text>
          </View>
          {nearby.map((r) => (
            <Link
              key={r.id}
              href={`/restaurant/${r.id}`}
              onPress={tap}
              asChild
            >
              <TouchableOpacity style={styles.rowCard}>
                <Image source={{ uri: r.image }} style={styles.rowImg} />
                <View style={styles.rowInfo}>
                  <Text style={styles.rowName}>{r.name}</Text>
                  <View style={styles.rowStats}>
                    <Ionicons
                      name={icon("star") as any}
                      size={11}
                      color={theme.chart3}
                    />
                    <Text style={styles.rowStat}>{r.rating}</Text>
                    <Text style={styles.rowStat}>· {r.deliveryTime}</Text>
                    <Text style={styles.rowStat}>· {r.deliveryFee}</Text>
                    <Text style={styles.rowStat}>· {r.distance}</Text>
                  </View>
                  {r.promotion && (
                    <View style={styles.rowPromo}>
                      <Text style={styles.rowPromoText}>{r.promotion}</Text>
                    </View>
                  )}
                </View>
                <View style={styles.ratingBadge}>
                  <Text style={styles.ratingText}>{r.rating}</Text>
                </View>
              </TouchableOpacity>
            </Link>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.bg },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: platform.useLargeTitles ? "flex-start" : "center",
    paddingHorizontal: theme.spacing.lg,
    paddingTop: platform.headerTopPadding,
    paddingBottom: theme.spacing.md,
  },
  // iOS large title
  largeTitle: {
    fontSize: platform.headerSize,
    fontWeight: "800",
    color: theme.cream,
    letterSpacing: -0.5,
  },
  largeTitleAccent: { color: theme.accentDeep },
  // Android standard header
  headerLabel: { fontSize: 11, color: theme.creamAlpha(0.5) },
  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginTop: 2,
  },
  location: {
    fontSize: 15,
    fontWeight: "600",
    color: theme.cream,
    fontFamily: platform.bodyFont,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: theme.chart1,
  },
  scroll: { paddingBottom: 100 },
  heroSection: {
    paddingHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.lg,
  },
  hero: {
    fontSize: 26,
    fontWeight: "800",
    color: theme.cream,
    letterSpacing: -0.5,
  },
  heroAccent: { color: theme.accentDeep },
  pillsScroll: { marginBottom: theme.spacing.xl },
  pillsInner: { paddingHorizontal: theme.spacing.lg, gap: 8 },
  pill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: theme.card,
    borderWidth: 1,
    borderColor: theme.chart1,
  },
  pillActive: {
    backgroundColor: theme.accentDeep,
    borderColor: theme.accentDeep,
  },
  pillIcon: { fontSize: 15 },
  pillText: {
    fontSize: 13,
    fontWeight: "500",
    color: theme.creamAlpha(0.7),
    fontFamily: platform.bodyFont,
  },
  pillTextActive: { color: "#fff" },
  section: { marginBottom: theme.spacing.xl },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.md,
  },
  sectionTitle: {
    fontSize: platform.useLargeTitles ? 22 : 18,
    fontWeight: platform.sectionWeight as any,
    color: theme.cream,
    paddingHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.md,
    letterSpacing: -0.3,
    fontFamily: platform.headingFont,
  },
  sectionCount: { fontSize: 12, color: theme.creamAlpha(0.5) },
  featuredInner: { paddingHorizontal: theme.spacing.lg, gap: 12 },
  featuredCard: {
    width: SCREEN_WIDTH * 0.65,
    height: 220,
    borderRadius: platform.cardRadius,
    overflow: "hidden",
    backgroundColor: theme.card,
    ...(Platform.OS === "ios"
      ? {}
      : { elevation: 4 }),
  },
  featuredImg: {
    width: "100%",
    height: "100%",
    position: "absolute",
  },
  featuredOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.35)",
  },
  promoBadge: {
    position: "absolute",
    top: 10,
    left: 10,
    backgroundColor: theme.accentDeep,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: platform.smRadius,
  },
  promoText: { color: "#fff", fontSize: 11, fontWeight: "700" },
  featuredContent: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: theme.spacing.lg,
  },
  featuredName: {
    fontSize: 17,
    fontWeight: "800",
    color: "#fff",
    marginBottom: 6,
    fontFamily: platform.headingFont,
  },
  stats: { flexDirection: "row", alignItems: "center", gap: 4 },
  statText: { fontSize: 11, color: theme.creamAlpha(0.8), marginRight: 6 },
  rowCard: {
    flexDirection: "row",
    backgroundColor: theme.card,
    borderRadius: platform.cardRadius,
    padding: theme.spacing.md,
    marginHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.md,
    alignItems: "center",
    ...platform.cardShadow,
  },
  rowImg: {
    width: 80,
    height: 80,
    borderRadius: platform.mdRadius,
    backgroundColor: theme.chart1,
  },
  rowInfo: { flex: 1, marginLeft: theme.spacing.md, justifyContent: "center" },
  rowName: {
    fontSize: 15,
    fontWeight: "700",
    color: theme.cream,
    fontFamily: platform.headingFont,
  },
  rowStats: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
    gap: 2,
  },
  rowStat: { fontSize: 11, color: theme.creamAlpha(0.5) },
  rowPromo: {
    backgroundColor: theme.accentDeep + "20",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: platform.smRadius,
    marginTop: 6,
    alignSelf: "flex-start",
  },
  rowPromoText: { fontSize: 10, color: theme.accent, fontWeight: "600" },
  ratingBadge: {
    backgroundColor: theme.muted,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: platform.smRadius,
  },
  ratingText: {
    fontSize: 12,
    fontWeight: "700",
    color: theme.chart3,
  },
});
