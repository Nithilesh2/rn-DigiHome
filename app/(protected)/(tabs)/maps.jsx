import { Ionicons } from "@expo/vector-icons"
import * as Location from "expo-location"
import { useCallback, useEffect, useRef, useState } from "react"
import {
  ActivityIndicator,
  AppState,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  useColorScheme,
  View,
} from "react-native"
import MapView, { Marker, PROVIDER_GOOGLE } from "react-native-maps"

// ─── Theme tokens ─────────────────────────────────────────────────────────────
const LIGHT = {
  primary: "#2E7D32",
  primaryDark: "#1B5E20",
  primaryLight: "#E8F5E9",
  primarySoft: "#F1F8E9",
  primaryBorder: "#C8E6C9",
  primaryGreen: "#3B6D11",
  gold: "#F59E0B",
  goldBg: "#FFFBEB",
  goldText: "#92400E",
  red: "#EF4444",
  blueBg: "#EFF6FF",
  blueText: "#1D4ED8",
  pinkBg: "#FCE7F3",
  pinkText: "#9D174D",
  card: "#FFFFFF",
  topbar: "#2E7D32",
  topbarText: "#FFFFFF",
  topbarSub: "rgba(255,255,255,0.6)",
  t1: "#111827",
  t2: "#6B7280",
  t3: "#9CA3AF",
  border: "#E5E7EB",
  divider: "#F3F4F6",
  panelBg: "#FFFFFF",
  markerBg: "#FFFFFF",
  controlBg: "rgba(255,255,255,0.93)",
  controlBorder: "#E5E7EB",
}

const DARK = {
  primary: "#4CAF50",
  primaryDark: "#2E7D32",
  primaryLight: "#1B2E1C",
  primarySoft: "#162217",
  primaryBorder: "#2A4A2B",
  primaryGreen: "#81C784",
  gold: "#FBC02D",
  goldBg: "#2A2000",
  goldText: "#FBC02D",
  red: "#EF5350",
  blueBg: "#0D1F3C",
  blueText: "#64B5F6",
  pinkBg: "#2D1020",
  pinkText: "#F48FB1",
  card: "#1E1E1E",
  topbar: "#1A1A1A",
  topbarText: "#FFFFFF",
  topbarSub: "rgba(255,255,255,0.5)",
  t1: "#F3F4F6",
  t2: "#9CA3AF",
  t3: "#6B7280",
  border: "#2D2D2D",
  divider: "#252525",
  panelBg: "#1E1E1E",
  markerBg: "#2A2A2A",
  controlBg: "rgba(30,30,30,0.95)",
  controlBorder: "#2D2D2D",
}

// ─── Base member data ─────────────────────────────────────────────────────────
const BASE_MEMBERS = [
  {
    id: "RK",
    name: "Ravi",
    initials: "RK",
    avKey: "green",
    liveDotKey: "primary",
    location: "Tap refresh to get location",
    updatedAt: "Not fetched yet",
    badge: "Home",
    badgeKey: "green",
    isMe: true,
    coordinate: { latitude: 17.4948, longitude: 78.3996 },
  },
  {
    id: "PS",
    name: "Priya",
    initials: "PS",
    avKey: "pink",
    liveDotKey: "gold",
    location: "Near D-Mart, KPHB Colony",
    updatedAt: "2 min ago",
    badge: "Out",
    badgeKey: "gold",
    isMe: false,
    coordinate: { latitude: 17.4878, longitude: 78.3876 },
  },
  {
    id: "AK",
    name: "Arun",
    initials: "AK",
    avKey: "blue",
    liveDotKey: "muted",
    location: "JNTU College, Kukatpally",
    updatedAt: "15 min ago",
    badge: "College",
    badgeKey: "blue",
    isMe: false,
    coordinate: { latitude: 17.4985, longitude: 78.3905 },
  },
  {
    id: "KR",
    name: "Kavya",
    initials: "KR",
    avKey: "gold",
    liveDotKey: "muted",
    location: "Hitec City, Madhapur",
    updatedAt: "8 min ago",
    badge: "Work",
    badgeKey: "softGreen",
    isMe: false,
    coordinate: { latitude: 17.4471, longitude: 78.3771 },
  },
]

const resolveMembers = (C) =>
  BASE_MEMBERS.map((m) => ({
    ...m,
    avBg: {
      green: C.primaryLight,
      pink: C.pinkBg,
      blue: C.blueBg,
      gold: C.goldBg,
    }[m.avKey],
    avFg: {
      green: C.primaryDark,
      pink: C.pinkText,
      blue: C.blueText,
      gold: C.goldText,
    }[m.avKey],
    liveDot: { primary: C.primary, gold: C.gold, muted: C.t3 }[m.liveDotKey],
    badgeBg: {
      green: C.primaryLight,
      gold: C.goldBg,
      blue: C.blueBg,
      softGreen: C.primarySoft,
    }[m.badgeKey],
    badgeText: {
      green: C.primaryDark,
      gold: C.goldText,
      blue: C.blueText,
      softGreen: C.primaryGreen,
    }[m.badgeKey],
  }))

const INITIAL_REGION = {
  latitude: 17.476,
  longitude: 78.388,
  latitudeDelta: 0.09,
  longitudeDelta: 0.09,
}

// ─── Map styles ───────────────────────────────────────────────────────────────
const MAP_STYLE_LIGHT = [
  { elementType: "geometry", stylers: [{ color: "#eaf0ea" }] },
  { elementType: "labels.text.fill", stylers: [{ color: "#4a5568" }] },
  { elementType: "labels.text.stroke", stylers: [{ color: "#ffffff" }] },
  {
    featureType: "road",
    elementType: "geometry",
    stylers: [{ color: "#ffffff" }],
  },
  {
    featureType: "road.arterial",
    elementType: "geometry",
    stylers: [{ color: "#f5f5f5" }],
  },
  {
    featureType: "road.highway",
    elementType: "geometry",
    stylers: [{ color: "#e8e8e8" }],
  },
  {
    featureType: "water",
    elementType: "geometry",
    stylers: [{ color: "#b3d4f5" }],
  },
  {
    featureType: "poi.park",
    elementType: "geometry",
    stylers: [{ color: "#c8e6c9" }],
  },
  {
    featureType: "poi",
    elementType: "labels",
    stylers: [{ visibility: "off" }],
  },
  { featureType: "transit", stylers: [{ visibility: "off" }] },
]

const MAP_STYLE_DARK = [
  { elementType: "geometry", stylers: [{ color: "#1a2a1a" }] },
  { elementType: "labels.text.fill", stylers: [{ color: "#8a9a8a" }] },
  { elementType: "labels.text.stroke", stylers: [{ color: "#1a2a1a" }] },
  {
    featureType: "road",
    elementType: "geometry",
    stylers: [{ color: "#2a3a2a" }],
  },
  {
    featureType: "road.arterial",
    elementType: "geometry",
    stylers: [{ color: "#243024" }],
  },
  {
    featureType: "road.highway",
    elementType: "geometry",
    stylers: [{ color: "#1e2e1e" }],
  },
  {
    featureType: "water",
    elementType: "geometry",
    stylers: [{ color: "#0d1f33" }],
  },
  {
    featureType: "poi.park",
    elementType: "geometry",
    stylers: [{ color: "#1a2e1a" }],
  },
  {
    featureType: "poi",
    elementType: "labels",
    stylers: [{ visibility: "off" }],
  },
  { featureType: "transit", stylers: [{ visibility: "off" }] },
]

// ─── Helpers ──────────────────────────────────────────────────────────────────
const getAddressFromCoordinates = async (latitude, longitude) => {
  try {
    const res = await Location.reverseGeocodeAsync({ latitude, longitude })
    if (res?.[0]) {
      const { street, name, subregion, district, city } = res[0]
      const parts = []
      if (street || name) parts.push(street || name)
      if (subregion) parts.push(subregion)
      if (district) parts.push(district)
      if (city) parts.push(city)
      return parts.join(", ") || "Current Location"
    }
    return "Current Location"
  } catch {
    return "Current Location"
  }
}

// Format how long ago a timestamp was
const timeAgoLabel = (ts) => {
  if (!ts) return "Not fetched yet"
  const diff = Math.floor((Date.now() - ts) / 1000)
  if (diff < 10) return "Just now"
  if (diff < 60) return `${diff}s ago`
  if (diff < 3600) return `${Math.floor(diff / 60)} min ago`
  return `${Math.floor(diff / 3600)}h ago`
}

// ─── Member Marker ────────────────────────────────────────────────────────────
const MemberMarker = ({ member, isSelected, C }) => (
  <View style={styles.markerWrap}>
    <View
      style={[
        styles.markerBubble,
        { backgroundColor: C.markerBg, borderColor: C.border },
        isSelected && {
          borderColor: C.primary,
          backgroundColor: C.primaryLight,
        },
      ]}
    >
      <View style={[styles.markerAv, { backgroundColor: member.avBg }]}>
        <Text style={[styles.markerAvText, { color: member.avFg }]}>
          {member.initials}
        </Text>
      </View>
      <Text
        style={[
          styles.markerName,
          { color: C.t1 },
          isSelected && { color: C.primary },
        ]}
      >
        {member.name}
      </Text>
    </View>
    <View
      style={[
        styles.markerTail,
        { backgroundColor: isSelected ? C.primary : C.t3 },
      ]}
    />
    <View
      style={[
        styles.markerDot,
        { backgroundColor: isSelected ? C.primary : C.t3 },
      ]}
    />
  </View>
)

// ─── Member Row ───────────────────────────────────────────────────────────────
const MemberRow = ({ member, isSelected, onPress, isFetchingMe, C }) => (
  <TouchableOpacity
    style={[
      styles.memberRow,
      { borderBottomColor: C.divider },
      isSelected && { backgroundColor: C.primarySoft },
    ]}
    onPress={() => onPress(member)}
    activeOpacity={0.7}
  >
    <View style={[styles.mav, { backgroundColor: member.avBg }]}>
      <Text style={[styles.mavText, { color: member.avFg }]}>
        {member.initials}
      </Text>
      <View
        style={[
          styles.mavDot,
          { backgroundColor: member.liveDot, borderColor: C.panelBg },
        ]}
      />
    </View>

    <View style={styles.minfo}>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 5 }}>
        <Text style={[styles.mname, { color: C.t1 }]}>{member.name}</Text>
        {member.isMe && (
          <Text style={[styles.meTag, { color: C.t3 }]}>(You)</Text>
        )}
      </View>

      {member.isMe && isFetchingMe ? (
        <View style={styles.fetchingRow}>
          <ActivityIndicator
            size="small"
            color={C.primary}
            style={{ transform: [{ scale: 0.7 }] }}
          />
          <Text style={[styles.fetchingText, { color: C.t3 }]}>
            Fetching location...
          </Text>
        </View>
      ) : (
        <Text style={[styles.mloc, { color: C.t2 }]} numberOfLines={1}>
          {member.location}
        </Text>
      )}

      <Text style={[styles.mtime, { color: C.t3 }]}>{member.updatedAt}</Text>
    </View>

    <View style={styles.mright}>
      <View style={[styles.mbadge, { backgroundColor: member.badgeBg }]}>
        <Text style={[styles.mbadgeText, { color: member.badgeText }]}>
          {member.badge}
        </Text>
      </View>
      {!member.isMe && (
        <TouchableOpacity
          style={[
            styles.navBtn,
            { backgroundColor: C.primaryLight, borderColor: C.primaryBorder },
          ]}
          activeOpacity={0.7}
        >
          <Ionicons name="navigate-outline" size={14} color={C.primary} />
        </TouchableOpacity>
      )}
    </View>
  </TouchableOpacity>
)

// ─── Pill Button ──────────────────────────────────────────────────────────────
const PillBtn = ({ icon, label, active, onPress, C }) => (
  <TouchableOpacity
    onPress={onPress}
    activeOpacity={0.75}
    style={[
      styles.pillBtn,
      { backgroundColor: C.controlBg, borderColor: C.controlBorder },
      active && { backgroundColor: C.primaryLight, borderColor: C.primary },
    ]}
  >
    <Ionicons name={icon} size={13} color={active ? C.primary : C.t2} />
    <Text style={[styles.pillBtnText, { color: active ? C.primary : C.t2 }]}>
      {label}
    </Text>
  </TouchableOpacity>
)

// ─── Main Screen ──────────────────────────────────────────────────────────────
const MapsScreen = () => {
  const systemScheme = useColorScheme()
  const [themeMode, setThemeMode] = useState("light")
  const [mapType, setMapType] = useState("satellite")
  const [selectedId, setSelectedId] = useState("RK")
  const [members, setMembers] = useState(() => resolveMembers(LIGHT))
  const [isFetching, setIsFetching] = useState(false)
  const [lastFetchedAt, setLastFetchedAt] = useState(null) // timestamp of last fetch
  const [myCoords, setMyCoords] = useState(null)
  const [updatedLabel, setUpdatedLabel] = useState("Not fetched yet")
  const mapRef = useRef(null)
  const timerRef = useRef(null) // for live "X min ago" label
  const appState = useRef(AppState.currentState)

  const isDark =
    themeMode === "dark" || (themeMode === "system" && systemScheme === "dark")
  const C = isDark ? DARK : LIGHT

  // Re-resolve colors when theme changes, preserve live data
  useEffect(() => {
    setMembers((prev) =>
      resolveMembers(C).map((resolved, i) => ({
        ...resolved,
        location: prev[i]?.location ?? resolved.location,
        updatedAt: prev[i]?.updatedAt ?? resolved.updatedAt,
        coordinate: prev[i]?.coordinate ?? resolved.coordinate,
      })),
    )
  }, [isDark])

  // Update "X min ago" label every 30s without re-fetching GPS
  useEffect(() => {
    timerRef.current = setInterval(() => {
      if (lastFetchedAt) {
        setUpdatedLabel(timeAgoLabel(lastFetchedAt))
        setMembers((prev) =>
          prev.map((m) =>
            m.isMe ? { ...m, updatedAt: timeAgoLabel(lastFetchedAt) } : m,
          ),
        )
      }
    }, 30_000)
    return () => clearInterval(timerRef.current)
  }, [lastFetchedAt])

  // Stop location use when app goes to background — battery saving
  useEffect(() => {
    const sub = AppState.addEventListener("change", (nextState) => {
      if (
        appState.current === "active" &&
        nextState.match(/inactive|background/)
      ) {
        // App going to background — nothing to stop since we don't watch
        // This hook is intentionally left as a safety net
      }
      appState.current = nextState
    })
    return () => sub.remove()
  }, [])

  // ── Core location fetch (called once on mount + on manual refresh) ──────────
  const fetchMyLocation = useCallback(async () => {
    if (isFetching) return // prevent double-tap
    setIsFetching(true)

    try {
      const { status } = await Location.requestForegroundPermissionsAsync()
      if (status !== "granted") {
        setMembers((prev) =>
          prev.map((m) =>
            m.isMe
              ? { ...m, location: "Location permission denied", updatedAt: "–" }
              : m,
          ),
        )
        return
      }

      // LOW_POWER accuracy = less battery drain, still accurate enough for family tracking
      const loc = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      })

      const coords = {
        latitude: loc.coords.latitude,
        longitude: loc.coords.longitude,
      }
      const address = await getAddressFromCoordinates(
        coords.latitude,
        coords.longitude,
      )
      const now = Date.now()

      setMyCoords(coords)
      setLastFetchedAt(now)
      setUpdatedLabel("Just now")

      setMembers((prev) =>
        prev.map((m) =>
          m.isMe
            ? {
                ...m,
                coordinate: coords,
                location: address,
                updatedAt: "Just now",
              }
            : m,
        ),
      )

      mapRef.current?.animateToRegion(
        { ...coords, latitudeDelta: 0.005, longitudeDelta: 0.005 },
        800,
      )
    } finally {
      setIsFetching(false)
    }
  }, [isFetching])

  // Fetch ONCE on mount — no continuous watching
  useEffect(() => {
    fetchMyLocation()
  }, [])

  const handleSelectMember = (member) => {
    setSelectedId(member.id)
    mapRef.current?.animateToRegion(
      { ...member.coordinate, latitudeDelta: 0.005, longitudeDelta: 0.005 },
      600,
    )
  }

  // Go to my location without re-fetching GPS
  const handleGoToMyLocation = () => {
    const target = myCoords ?? INITIAL_REGION
    mapRef.current?.animateToRegion(
      { ...target, latitudeDelta: 0.005, longitudeDelta: 0.005 },
      600,
    )
    setSelectedId("RK")
  }

  // Refresh = manual re-fetch (user explicitly asked)
  const handleRefresh = () => {
    fetchMyLocation()
  }

  const activeMapStyle =
    mapType === "satellite" ? [] : isDark ? MAP_STYLE_DARK : MAP_STYLE_LIGHT

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: C.topbar }]}>
      <StatusBar barStyle="light-content" backgroundColor={C.topbar} />

      {/* ── Top bar ── */}
      <View style={[styles.topbar, { backgroundColor: C.topbar }]}>
        <View style={styles.topbarRow}>
          <View style={{ flex: 1 }}>
            <Text style={[styles.topbarTitle, { color: C.topbarText }]}>
              Family locations
            </Text>
            {isFetching ? (
              <View style={styles.fetchingSubRow}>
                <ActivityIndicator
                  size="small"
                  color="rgba(255,255,255,0.8)"
                  style={{ transform: [{ scale: 0.65 }] }}
                />
                <Text style={[styles.topbarSub, { color: C.topbarSub }]}>
                  Fetching your location...
                </Text>
              </View>
            ) : (
              <Text style={[styles.topbarSub, { color: C.topbarSub }]}>
                {lastFetchedAt
                  ? `Updated ${updatedLabel}`
                  : "Tap refresh to get location"}
              </Text>
            )}
          </View>

          {/* Refresh button — manual re-fetch only */}
          <TouchableOpacity
            style={[styles.refreshBtn, isFetching && { opacity: 0.5 }]}
            onPress={handleRefresh}
            activeOpacity={0.8}
            disabled={isFetching}
          >
            {isFetching ? (
              <ActivityIndicator size="small" color="#fff" />
            ) : (
              <Ionicons name="refresh-outline" size={16} color="#fff" />
            )}
          </TouchableOpacity>
        </View>

        {/* Theme mode selector */}
        <View style={styles.controlRow}>
          <PillBtn
            icon="sunny-outline"
            label="Light"
            active={themeMode === "light"}
            onPress={() => setThemeMode("light")}
            C={C}
          />
          <PillBtn
            icon="moon-outline"
            label="Dark"
            active={themeMode === "dark"}
            onPress={() => setThemeMode("dark")}
            C={C}
          />
          <PillBtn
            icon="phone-portrait-outline"
            label="System"
            active={themeMode === "system"}
            onPress={() => setThemeMode("system")}
            C={C}
          />
        </View>
      </View>

      {/* ── Map ── */}
      <View style={styles.mapWrap}>
        <MapView
          ref={mapRef}
          style={styles.map}
          provider={PROVIDER_GOOGLE}
          initialRegion={INITIAL_REGION}
          mapType={mapType}
          // showsUserLocation OFF — we manage our own markers, no continuous GPS pulse
          showsUserLocation={false}
          showsMyLocationButton={false}
          showsCompass={false}
          toolbarEnabled={false}
          customMapStyle={activeMapStyle}
        >
          {members.map((member) => (
            <Marker
              key={member.id}
              coordinate={member.coordinate}
              onPress={() => handleSelectMember(member)}
              anchor={{ x: 0.5, y: 1 }}
            >
              <MemberMarker
                member={member}
                isSelected={selectedId === member.id}
                C={C}
              />
            </Marker>
          ))}
        </MapView>

        {/* Map type — top left */}
        <View style={styles.mapTypeRow}>
          <PillBtn
            icon="map-outline"
            label="Default"
            active={mapType === "standard"}
            onPress={() => setMapType("standard")}
            C={C}
          />
          <PillBtn
            icon="globe-outline"
            label="Satellite"
            active={mapType === "satellite"}
            onPress={() => setMapType("satellite")}
            C={C}
          />
        </View>

        {/* My location button — top right */}
        <TouchableOpacity
          style={[
            styles.myLocBtn,
            { backgroundColor: C.controlBg, borderColor: C.controlBorder },
          ]}
          onPress={handleGoToMyLocation}
          activeOpacity={0.8}
        >
          {isFetching ? (
            <ActivityIndicator size="small" color={C.primary} />
          ) : (
            <Ionicons name="locate" size={18} color={C.primary} />
          )}
        </TouchableOpacity>

        {/* Loading overlay — only while first fetch */}
        {isFetching && (
          <View
            style={[
              styles.loadingOverlay,
              {
                backgroundColor: isDark
                  ? "rgba(0,0,0,0.45)"
                  : "rgba(255,255,255,0.55)",
              },
            ]}
          >
            <View
              style={[
                styles.loadingCard,
                { backgroundColor: C.controlBg, borderColor: C.controlBorder },
              ]}
            >
              <ActivityIndicator size="large" color={C.primary} />
              <Text style={[styles.loadingTitle, { color: C.t1 }]}>
                Getting your location
              </Text>
              <Text style={[styles.loadingSubtitle, { color: C.t3 }]}>
                This uses GPS only once
              </Text>
            </View>
          </View>
        )}

        {/* Last updated — bottom left */}
        <View
          style={[
            styles.updatedBadge,
            { backgroundColor: C.controlBg, borderColor: C.controlBorder },
          ]}
        >
          <View
            style={[
              styles.updatedDot,
              {
                backgroundColor:
                  lastFetchedAt && !isFetching ? C.primary : C.t3,
              },
            ]}
          />
          <Text style={[styles.updatedText, { color: C.t2 }]}>
            {isFetching
              ? "Locating..."
              : lastFetchedAt
                ? `Updated ${updatedLabel}`
                : "Not yet fetched"}
          </Text>
        </View>
      </View>

      {/* ── Bottom panel ── */}
      <View
        style={[
          styles.panel,
          { backgroundColor: C.panelBg, borderTopColor: C.border },
        ]}
      >
        <View style={[styles.panelHandle, { backgroundColor: C.border }]} />

        <View style={styles.panelHead}>
          <View>
            <Text style={[styles.panelTitle, { color: C.t1 }]}>
              {members.length} members tracked
            </Text>
            <Text style={[styles.panelSub, { color: C.t3 }]}>
              Tap refresh to update your location
            </Text>
          </View>
          <TouchableOpacity
            style={[
              styles.shareBtn,
              { backgroundColor: C.primaryLight, borderColor: C.primaryBorder },
            ]}
            activeOpacity={0.8}
          >
            <Ionicons name="share-social-outline" size={13} color={C.primary} />
            <Text style={[styles.shareBtnText, { color: C.primary }]}>
              Share location
            </Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          style={styles.membersList}
          showsVerticalScrollIndicator={false}
          bounces={false}
        >
          {members.map((member) => (
            <MemberRow
              key={member.id}
              member={member}
              isSelected={selectedId === member.id}
              onPress={handleSelectMember}
              isFetchingMe={isFetching}
              C={C}
            />
          ))}
        </ScrollView>
      </View>
    </SafeAreaView>
  )
}

export default MapsScreen

// ─── Styles ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  safe: { flex: 1 },

  topbar: { paddingHorizontal: 16, paddingTop: 16, paddingBottom: 12 },
  topbarRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  topbarTitle: { fontSize: 18, fontWeight: "500" },
  topbarSub: { fontSize: 12, marginTop: 2 },
  fetchingSubRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 2,
    gap: 2,
  },
  refreshBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: "rgba(255,255,255,0.15)",
    borderWidth: 0.5,
    borderColor: "rgba(255,255,255,0.3)",
    alignItems: "center",
    justifyContent: "center",
  },

  controlRow: { flexDirection: "row", gap: 7 },
  pillBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    borderRadius: 18,
    borderWidth: 0.5,
    paddingHorizontal: 11,
    paddingVertical: 5,
  },
  pillBtnText: { fontSize: 11, fontWeight: "500" },

  mapWrap: { flex: 1, position: "relative" },
  map: { flex: 1 },

  mapTypeRow: {
    position: "absolute",
    top: 10,
    left: 10,
    flexDirection: "row",
    gap: 7,
  },

  myLocBtn: {
    position: "absolute",
    top: 10,
    right: 10,
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 0.5,
    alignItems: "center",
    justifyContent: "center",
  },

  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    alignItems: "center",
    justifyContent: "center",
  },
  loadingCard: {
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 16,
    borderWidth: 0.5,
    paddingHorizontal: 32,
    paddingVertical: 24,
    gap: 10,
  },
  loadingTitle: { fontSize: 15, fontWeight: "500", marginTop: 4 },
  loadingSubtitle: { fontSize: 12 },

  updatedBadge: {
    position: "absolute",
    bottom: 10,
    left: 10,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderWidth: 0.5,
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  updatedDot: { width: 6, height: 6, borderRadius: 3 },
  updatedText: { fontSize: 10 },

  markerWrap: { alignItems: "center" },
  markerBubble: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    borderRadius: 20,
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderWidth: 1.5,
  },
  markerAv: {
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  markerAvText: { fontSize: 7, fontWeight: "500" },
  markerName: { fontSize: 11, fontWeight: "500" },
  markerTail: { width: 2, height: 7, marginTop: -1 },
  markerDot: { width: 6, height: 6, borderRadius: 3, marginTop: -1 },

  panel: {
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    borderTopWidth: 0.5,
    paddingBottom: 12,
    maxHeight: 320,
  },
  panelHandle: {
    width: 36,
    height: 3,
    borderRadius: 2,
    alignSelf: "center",
    marginTop: 10,
    marginBottom: 14,
  },
  panelHead: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  panelTitle: { fontSize: 13, fontWeight: "500" },
  panelSub: { fontSize: 11, marginTop: 2 },
  shareBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    borderWidth: 0.5,
    borderRadius: 10,
    paddingHorizontal: 11,
    paddingVertical: 6,
  },
  shareBtnText: { fontSize: 11, fontWeight: "500" },

  membersList: { paddingHorizontal: 16, marginBottom: 55 },
  memberRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 11,
    borderBottomWidth: 0.5,
  },
  mav: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    position: "relative",
  },
  mavText: { fontSize: 13, fontWeight: "500" },
  mavDot: {
    position: "absolute",
    bottom: 0,
    right: 0,
    width: 10,
    height: 10,
    borderRadius: 5,
    borderWidth: 2,
  },
  minfo: { flex: 1, minWidth: 0 },
  mname: { fontSize: 14, fontWeight: "500" },
  meTag: { fontSize: 11, fontWeight: "400" },
  fetchingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginTop: 2,
  },
  fetchingText: { fontSize: 11 },
  mloc: { fontSize: 12, marginTop: 2 },
  mtime: { fontSize: 10, marginTop: 2 },
  mright: { alignItems: "flex-end", gap: 5 },
  mbadge: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 8 },
  mbadgeText: { fontSize: 10, fontWeight: "500" },
  navBtn: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 0.5,
    alignItems: "center",
    justifyContent: "center",
  },
})
