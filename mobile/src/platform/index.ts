import { Platform, StyleSheet } from "react-native";

export const platform = {
  /** Font family for headings */
  headingFont:
    Platform.OS === "ios" ? "System" : "sans-serif-medium",

  /** Font family for body text */
  bodyFont: Platform.OS === "ios" ? "System" : "sans-serif",

  /** Card border radius */
  cardRadius: Platform.OS === "ios" ? 18 : 12,

  /** Button/pill border radius */
  pillRadius: Platform.OS === "ios" ? 999 : 20,

  /** Small element radius */
  smRadius: Platform.OS === "ios" ? 12 : 8,

  /** Medium element radius */
  mdRadius: Platform.OS === "ios" ? 14 : 10,

  /** Header font size */
  headerSize: Platform.OS === "ios" ? 34 : 22,

  /** Section title font weight */
  sectionWeight: Platform.OS === "ios" ? "700" : "500",

  /** Card elevation — iOS uses shadow, Android uses elevation */
  cardShadow: Platform.select({
    ios: {
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 12,
    } as const,
    android: {
      elevation: 4,
    } as const,
    default: {},
  }),

  /** Whether to show large iOS-style titles */
  useLargeTitles: Platform.OS === "ios",

  /** Icon family prefix for platform-native look */
  iconStyle: Platform.OS === "ios" ? "sf" : "material",

  /** Category chip — iOS pill, Android flat chip */
  categoryChip: Platform.select({
    ios: {
      borderRadius: 999,
      paddingHorizontal: 16,
      paddingVertical: 10,
    } as const,
    android: {
      borderRadius: 8,
      paddingHorizontal: 12,
      paddingVertical: 8,
    } as const,
    default: {
      borderRadius: 999,
      paddingHorizontal: 16,
      paddingVertical: 10,
    } as const,
  }),

  /** Tab bar height */
  tabBarHeight: Platform.OS === "ios" ? 88 : 64,

  /** Tab bar padding bottom (safe area) */
  tabBarPaddingBottom: Platform.OS === "ios" ? 28 : 8,

  /** Input field radius */
  inputRadius: Platform.OS === "ios" ? 14 : 8,

  /** Navigation — ios large title offset */
  headerTopPadding: Platform.OS === "ios" ? 56 : 48,
};

/**
 * Returns platform-aware icon name mapping.
 * Use `icon("search")` instead of hardcoding "search" or "search-outline".
 */
export function icon(
  name: string,
  filled = false
): string {
  const map: Record<string, { ios: string; android: string }> = {
    compass: { ios: filled ? "compass" : "compass-outline", android: "compass" },
    search: { ios: filled ? "search" : "search-outline", android: "search" },
    cart: { ios: filled ? "cart" : "cart-outline", android: "cart" },
    location: { ios: filled ? "location" : "location-outline", android: "location" },
    star: { ios: filled ? "star" : "star-outline", android: "star" },
    time: { ios: filled ? "time" : "time-outline", android: "time" },
    bicycle: { ios: "bicycle", android: "bicycle" },
    add: { ios: "add", android: "add" },
    remove: { ios: "remove", android: "remove" },
    close: { ios: "close", android: "close" },
    back: { ios: "chevron-back", android: "arrow-back" },
    down: { ios: "chevron-down", android: "chevron-down" },
    info: {
      ios: "information-circle-outline",
      android: "information-circle-outline",
    },
    chat: { ios: "chatbubble-outline", android: "chatbubble-outline" },
    call: { ios: "call", android: "call" },
    checkmark: { ios: "checkmark-circle", android: "check-circle" },
    receipt: { ios: "receipt-outline", android: "receipt-outline" },
    trash: { ios: "trash-outline", android: "trash-outline" },
    card: { ios: "card", android: "card" },
    reorder: { ios: "refresh-outline", android: "refresh" },
    "arrow-up": { ios: "arrow-up", android: "arrow-up" },
  };

  const entry = map[name];
  if (!entry) {
    console.warn(`Icon "${name}" not found in platform map`);
    return name;
  }
  return Platform.OS === "ios" ? entry.ios : entry.android;
}
