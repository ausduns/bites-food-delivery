import { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Image,
  Platform,
} from "react-native";
import { Link } from "expo-router";
import * as Haptics from "expo-haptics";
import { Ionicons } from "@expo/vector-icons";
import { theme } from "@/lib/theme";
import { platform, icon } from "@/platform";
import { categories, restaurants } from "@/data";

const recentSearches = [
  "Sushi near me",
  "Pizza delivery",
  "Healthy bowls",
  "Late night burgers",
];

export default function SearchScreen() {
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);

  const results =
    query.length > 0
      ? restaurants.filter(
          (r) =>
            r.name.toLowerCase().includes(query.toLowerCase()) ||
            r.categories.some((c) =>
              c.toLowerCase().includes(query.toLowerCase())
            )
        )
      : [];

  const tap = () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View
          style={[
            styles.searchBox,
            focused && styles.searchBoxFocused,
          ]}
        >
          <Ionicons
            name={icon("search") as any}
            size={18}
            color={theme.creamAlpha(0.4)}
          />
          <TextInput
            style={styles.input}
            placeholder="Search restaurants, cuisines..."
            placeholderTextColor={theme.creamAlpha(0.3)}
            value={query}
            onChangeText={setQuery}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            autoFocus
          />
          {query.length > 0 && (
            <TouchableOpacity onPress={() => setQuery("")}>
              <Ionicons
                name={icon("close") as any}
                size={16}
                color={theme.creamAlpha(0.4)}
              />
            </TouchableOpacity>
          )}
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        {query.length > 0 ? (
          <View style={styles.section}>
            <Text style={styles.resultCount}>
              {results.length} restaurant{results.length !== 1 ? "s" : ""}{" "}
              found
            </Text>
            {results.map((r) => (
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
                    </View>
                  </View>
                  <View style={styles.ratingBadge}>
                    <Text style={styles.ratingText}>{r.rating}</Text>
                  </View>
                </TouchableOpacity>
              </Link>
            ))}
            {results.length === 0 && (
              <View style={styles.empty}>
                <Text style={styles.emptyTitle}>
                  No results for &ldquo;{query}&rdquo;
                </Text>
                <Text style={styles.emptySub}>Try a different search</Text>
              </View>
            )}
          </View>
        ) : (
          <>
            {/* Recent searches */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>RECENT</Text>
              {recentSearches.map((s) => (
                <TouchableOpacity
                  key={s}
                  style={styles.recentItem}
                  onPress={() => {
                    tap();
                    setQuery(s);
                  }}
                >
                  <Ionicons
                    name={icon("time") as any}
                    size={16}
                    color={theme.creamAlpha(0.3)}
                  />
                  <Text style={styles.recentText}>{s}</Text>
                  <Ionicons
                    name={icon("arrow-up") as any}
                    size={14}
                    color={theme.creamAlpha(0.2)}
                    style={styles.recentArrow}
                  />
                </TouchableOpacity>
              ))}
            </View>

            {/* Browse cuisines */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>BROWSE CUISINES</Text>
              <View style={styles.cuisineGrid}>
                {categories.map((cat) => (
                  <TouchableOpacity
                    key={cat.id}
                    style={styles.cuisineCard}
                    onPress={() => {
                      tap();
                      setQuery(cat.name);
                    }}
                  >
                    <Text style={styles.cuisineIcon}>{cat.icon}</Text>
                    <Text style={styles.cuisineName}>{cat.name}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.bg },
  header: {
    paddingHorizontal: theme.spacing.lg,
    paddingTop: platform.headerTopPadding,
    paddingBottom: theme.spacing.md,
  },
  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: theme.input,
    borderRadius: platform.inputRadius,
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: Platform.OS === "ios" ? 14 : 10,
    borderWidth: 1,
    borderColor: theme.chart1,
  },
  searchBoxFocused: { borderColor: theme.accentDeep },
  input: {
    flex: 1,
    fontSize: Platform.OS === "ios" ? 17 : 14,
    color: theme.cream,
    fontFamily: platform.bodyFont,
  },
  scroll: { paddingBottom: 100 },
  section: {
    paddingHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.xl,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: "700",
    color: theme.creamAlpha(0.5),
    letterSpacing: 1,
    marginBottom: theme.spacing.md,
    fontFamily: platform.bodyFont,
  },
  recentItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingVertical: 10,
    paddingHorizontal: 8,
    borderRadius: platform.mdRadius,
  },
  recentText: {
    fontSize: 14,
    color: theme.creamAlpha(0.7),
    flex: 1,
    fontFamily: platform.bodyFont,
  },
  recentArrow: { marginLeft: "auto" },
  cuisineGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  cuisineCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: theme.card,
    borderWidth: 1,
    borderColor: theme.chart1,
    borderRadius: platform.mdRadius,
    padding: 14,
    width: "48%",
    ...platform.cardShadow,
  },
  cuisineIcon: { fontSize: 18 },
  cuisineName: {
    fontSize: 13,
    fontWeight: "500",
    color: theme.creamAlpha(0.8),
    fontFamily: platform.bodyFont,
  },
  resultCount: {
    fontSize: 12,
    color: theme.creamAlpha(0.5),
    marginBottom: theme.spacing.md,
  },
  rowCard: {
    flexDirection: "row",
    backgroundColor: theme.card,
    borderRadius: platform.cardRadius,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
    alignItems: "center",
    ...platform.cardShadow,
  },
  rowImg: {
    width: 70,
    height: 70,
    borderRadius: platform.mdRadius,
    backgroundColor: theme.chart1,
  },
  rowInfo: {
    flex: 1,
    marginLeft: theme.spacing.md,
    justifyContent: "center",
  },
  rowName: {
    fontSize: 14,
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
  ratingBadge: {
    backgroundColor: theme.muted,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: platform.smRadius,
  },
  ratingText: { fontSize: 12, fontWeight: "700", color: theme.chart3 },
  empty: { alignItems: "center", paddingTop: 60 },
  emptyTitle: { fontSize: 16, color: theme.creamAlpha(0.4) },
  emptySub: { fontSize: 13, color: theme.creamAlpha(0.3), marginTop: 4 },
});
