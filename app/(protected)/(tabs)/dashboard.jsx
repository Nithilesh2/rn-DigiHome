import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

// ─── Theme ────────────────────────────────────────────────────────────────────
const C = {
  primary: "#2E7D32",
  primaryDark: "#1B5E20",
  primaryMid: "#66BB6A",
  primaryLight: "#E8F5E9",
  primarySoft: "#F1F8E9",
  primaryBorder: "#C8E6C9",

  gold: "#F59E0B",
  goldBg: "#FFFBEB",
  goldText: "#92400E",
  red: "#EF4444",
  redBg: "#FEF2F2",
  redText: "#991B1B",
  blue: "#3B82F6",
  blueBg: "#EFF6FF",
  blueText: "#1D4ED8",
  pink: "#EC4899",
  pinkBg: "#FCE7F3",
  pinkText: "#9D174D",

  bg: "#F8FAF8",
  card: "#FFFFFF",
  t1: "#111827",
  t2: "#6B7280",
  t3: "#9CA3AF",
  border: "#E5E7EB",
  divider: "#F3F4F6",
}

// ─── Data ─────────────────────────────────────────────────────────────────────
const familyMembers = [
  {
    initials: "RK",
    name: "Ravi",
    loc: "Home · Kukatpally",
    avBg: C.primaryLight,
    avFg: C.primaryDark,
    dot: C.primary,
  },
  {
    initials: "PS",
    name: "Priya",
    loc: "Near D-Mart",
    avBg: C.pinkBg,
    avFg: C.pinkText,
    dot: C.gold,
  },
  {
    initials: "AK",
    name: "Arun",
    loc: "College, JNTU",
    avBg: C.blueBg,
    avFg: C.blueText,
    dot: "#D1D5DB",
  },
  {
    initials: "KR",
    name: "Kavya",
    loc: "Work · Hitec City",
    avBg: C.goldBg,
    avFg: C.goldText,
    dot: "#D1D5DB",
  },
]

const groceryMembers = [
  {
    initials: "PS",
    name: "Priya",
    loc: "Near D-Mart",
    avBg: C.pinkBg,
    avFg: C.pinkText,
    items: [
      { id: "g1", name: "Milk", qty: "2 packets", done: false },
      { id: "g2", name: "Eggs", qty: "1 dozen", done: false },
      { id: "g3", name: "Bread", qty: "1 loaf", done: true },
    ],
  },
  {
    initials: "RK",
    name: "Ravi",
    loc: "Home",
    avBg: C.primaryLight,
    avFg: C.primaryDark,
    items: [
      { id: "g4", name: "Rice", qty: "5 kg", done: false },
      { id: "g5", name: "Dal", qty: "1 kg", done: false },
    ],
  },
  {
    initials: "AK",
    name: "Arun",
    loc: "Near JNTU",
    avBg: C.blueBg,
    avFg: C.blueText,
    items: [{ id: "g6", name: "Pen refills", qty: "2 pcs", done: false }],
  },
  {
    initials: "KR",
    name: "Kavya",
    loc: "Hitec City",
    avBg: C.goldBg,
    avFg: C.goldText,
    items: [{ id: "g7", name: "Coffee powder", qty: "200g", done: false }],
  },
]

const initialTasks = [
  { id: "t1", label: "Buy milk", time: "9 AM", done: true },
  { id: "t2", label: "Pay EB bill", time: "by 6 PM", done: false },
  { id: "t3", label: "Call plumber", time: "anytime", done: false },
]

const reminders = [
  {
    id: "r1",
    text: "Rent due",
    sub: "Tomorrow",
    dot: C.red,
    badgeBg: C.redBg,
    badgeText: C.redText,
    badge: "!",
  },
  {
    id: "r2",
    text: "Mom's b'day",
    sub: "Apr 5",
    dot: C.primary,
    badgeBg: C.primaryLight,
    badgeText: C.primaryDark,
    badge: "Apr 5",
  },
  {
    id: "r3",
    text: "Car service",
    sub: "Apr 7",
    dot: C.gold,
    badgeBg: C.goldBg,
    badgeText: C.goldText,
    badge: "Apr 7",
  },
]

const expenses = [
  {
    id: "e1",
    name: "Groceries",
    sub: "Today · Ravi",
    amount: "₹450",
    dotColor: C.gold,
  },
  {
    id: "e2",
    name: "Fuel",
    sub: "Yesterday · Kavya",
    amount: "₹300",
    dotColor: C.red,
  },
]

// ─── Sub-components ───────────────────────────────────────────────────────────
const Avatar = ({ initials, bg, fg, size = 34 }) => (
  <View
    style={[
      {
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: bg,
        alignItems: "center",
        justifyContent: "center",
      },
    ]}
  >
    <Text style={{ color: fg, fontSize: size * 0.32, fontWeight: "500" }}>
      {initials}
    </Text>
  </View>
)

const SectionHeading = ({ title, style }) => (
  <Text style={[styles.sh, style]}>{title}</Text>
)

// ─── Smart Grocery ────────────────────────────────────────────────────────────
const SmartGrocery = () => {
  const [activeTab, setActiveTab] = useState(0)
  const [checked, setChecked] = useState({})

  const member = groceryMembers[activeTab]
  const pending = member.items.filter((i) => !checked[i.id] && !i.done)
  const got = member.items.filter((i) => checked[i.id] || i.done)
  const totalPending = groceryMembers.reduce(
    (s, m) => s + m.items.filter((i) => !checked[i.id] && !i.done).length,
    0,
  )

  const toggle = (id) => setChecked((p) => ({ ...p, [id]: !p[id] }))

  return (
    <View style={styles.gcard}>
      {/* Header */}
      <View style={[styles.ghead, { backgroundColor: C.primary }]}>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <View style={{ flexDirection: "row", alignItems: "center", gap: 7 }}>
            <Ionicons name="cart-outline" size={15} color="#fff" />
            <Text style={styles.gheadTitle}>Tagged to members by location</Text>
          </View>
          <View style={styles.gpill}>
            <Text style={styles.gpillText}>{totalPending} pending</Text>
          </View>
        </View>
      </View>

      {/* Member tabs */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={{
          backgroundColor: C.primarySoft,
          borderBottomWidth: 0.5,
          borderBottomColor: C.primaryBorder,
        }}
      >
        {groceryMembers.map((m, i) => (
          <Pressable
            key={m.name}
            onPress={() => setActiveTab(i)}
            style={[styles.gtab, activeTab === i && styles.gtabActive]}
          >
            <Avatar initials={m.initials} bg={m.avBg} fg={m.avFg} size={24} />
            <Text style={[styles.gtn, activeTab === i && { color: C.primary }]}>
              {m.name}
            </Text>
            <Text style={styles.gtl} numberOfLines={1}>
              {m.loc.split(" ")[0]}
            </Text>
          </Pressable>
        ))}
      </ScrollView>

      {/* Items */}
      <View style={styles.gitems}>
        {pending.length > 0 && (
          <>
            <Text style={styles.gsl}>To pick up</Text>
            {pending.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={styles.gi}
                onPress={() => toggle(item.id)}
                activeOpacity={0.7}
              >
                <View style={[styles.gcb, { borderColor: C.primary }]} />
                <Text style={styles.gin}>{item.name}</Text>
                <Text style={styles.giq}>{item.qty}</Text>
              </TouchableOpacity>
            ))}
          </>
        )}
        {got.length > 0 && (
          <>
            <Text
              style={[
                styles.gsl,
                { color: C.t3, borderBottomColor: C.divider },
              ]}
            >
              Picked up
            </Text>
            {got.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={styles.gi}
                onPress={() => toggle(item.id)}
                activeOpacity={0.7}
              >
                <View
                  style={[
                    styles.gcb,
                    { backgroundColor: C.primary, borderColor: C.primary },
                  ]}
                >
                  <Ionicons name="checkmark" size={11} color="#fff" />
                </View>
                <Text
                  style={[
                    styles.gin,
                    { color: C.t3, textDecorationLine: "line-through" },
                  ]}
                >
                  {item.name}
                </Text>
                <Text style={[styles.giq, { color: C.t3 }]}>{item.qty}</Text>
              </TouchableOpacity>
            ))}
          </>
        )}
        {member.items.length === 0 && (
          <Text
            style={{
              fontSize: 13,
              color: C.t3,
              textAlign: "center",
              paddingVertical: 16,
            }}
          >
            No items assigned
          </Text>
        )}
      </View>

      {/* Footer */}
      <View style={styles.gfoot}>
        <Text style={styles.gfootTxt}>
          {pending.length > 0
            ? `${pending.length} items · ${member.name} can pick up`
            : `All picked up by ${member.name}!`}
        </Text>
        <TouchableOpacity style={styles.gadd}>
          <Text style={styles.gaddTxt}>+ Add item</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

// ─── Main Dashboard ───────────────────────────────────────────────────────────
const Dashboard = () => {
  const [tasks, setTasks] = useState(initialTasks)
  const toggleTask = (id) =>
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
    )

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor={C.primary} />
      <ScrollView
        style={styles.scroll}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 24 }}
      >
        {/* ── Hero header ── */}
        <View style={styles.hero}>
          <View style={styles.heroTop}>
            <View>
              <Text style={styles.heroName}>Good morning, Ravi</Text>
              <Text style={styles.heroSub}>
                Thursday, 2 Apr · 4 members active
              </Text>
            </View>
            <View style={styles.heroAv}>
              <Text style={{ color: "#fff", fontSize: 14, fontWeight: "500" }}>
                RK
              </Text>
            </View>
          </View>

          {/* Stat strip inside hero */}
          <View style={styles.statStrip}>
            {[
              { val: `${tasks.length}`, lbl: "Tasks" },
              { val: "₹750", lbl: "Spent" },
              { val: "7", lbl: "Grocery" },
            ].map((s, i) => (
              <View
                key={s.lbl}
                style={[
                  styles.ss,
                  i < 3 && {
                    borderRightWidth: 0.5,
                    borderRightColor: "rgba(255,255,255,0.15)",
                  },
                ]}
              >
                <Text style={styles.ssVal}>{s.val}</Text>
                <Text style={styles.ssLbl}>{s.lbl}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* ── Quick add chips ── */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{
            paddingHorizontal: 14,
            paddingTop: 14,
            gap: 7,
          }}
        >
          {["Task", "Grocery", "Remind"].map((label) => (
            <TouchableOpacity
              key={label}
              style={styles.qa}
              activeOpacity={0.75}
            >
              <View style={styles.qaPlus}>
                <Text
                  style={{ color: C.primary, fontSize: 14, lineHeight: 16 }}
                >
                  +
                </Text>
              </View>
              <Text style={styles.qaText}>{label}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* ── Family bar ── */}
        <SectionHeading
          title="Family — live locations"
          style={{ marginTop: 18 }}
        />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 14, gap: 8 }}
        >
          {familyMembers.map((m) => (
            <View key={m.name} style={styles.fcard}>
              <Avatar initials={m.initials} bg={m.avBg} fg={m.avFg} size={34} />
              <View style={{ flex: 1, minWidth: 0 }}>
                <Text style={styles.fn}>{m.name}</Text>
                <Text style={styles.fl} numberOfLines={1}>
                  {m.loc}
                </Text>
              </View>
              <View style={[styles.ldot, { backgroundColor: m.dot }]} />
            </View>
          ))}
        </ScrollView>

        {/* ── Smart Grocery ── */}
        <SectionHeading title="Smart grocery list" style={{ marginTop: 16 }} />
        <SmartGrocery />

        {/* ── Tasks + Reminders side by side ── */}
        <SectionHeading
          title="Today's tasks & reminders"
          style={{ marginTop: 16 }}
        />
        <View style={styles.twoCol}>
          {/* Tasks half-card */}
          <View style={styles.halfCard}>
            <View style={styles.hch}>
              <View style={[styles.hci, { backgroundColor: C.primaryLight }]}>
                <Ionicons name="calendar-outline" size={12} color={C.primary} />
              </View>
              <Text style={styles.hct}>Tasks</Text>
            </View>
            {tasks.map((task) => (
              <TouchableOpacity
                key={task.id}
                style={styles.hcRow}
                onPress={() => toggleTask(task.id)}
                activeOpacity={0.7}
              >
                <View
                  style={[
                    styles.cbox,
                    task.done && {
                      backgroundColor: C.primary,
                      borderColor: C.primary,
                    },
                  ]}
                >
                  {task.done && (
                    <Ionicons name="checkmark" size={9} color="#fff" />
                  )}
                </View>
                <View style={{ flex: 1 }}>
                  <Text
                    style={[
                      styles.hcText,
                      task.done && {
                        color: C.t3,
                        textDecorationLine: "line-through",
                      },
                    ]}
                    numberOfLines={1}
                  >
                    {task.label}
                  </Text>
                  <Text style={styles.hcMeta}>{task.time}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>

          {/* Reminders half-card */}
          <View style={styles.halfCard}>
            <View style={styles.hch}>
              <View style={[styles.hci, { backgroundColor: C.redBg }]}>
                <Ionicons
                  name="notifications-outline"
                  size={12}
                  color={C.red}
                />
              </View>
              <Text style={styles.hct}>Reminders</Text>
            </View>
            {reminders.map((r) => (
              <View key={r.id} style={styles.hcRow}>
                <View style={[styles.rdot, { backgroundColor: r.dot }]} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.hcText} numberOfLines={1}>
                    {r.text}
                  </Text>
                  <Text style={styles.hcMeta}>{r.sub}</Text>
                </View>
                <View style={[styles.badge, { backgroundColor: r.badgeBg }]}>
                  <Text style={[styles.badgeText, { color: r.badgeText }]}>
                    {r.badge}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* ── Expenses ── */}
        <SectionHeading title="Recent expenses" style={{ marginTop: 16 }} />
        <View style={styles.card}>
          <View style={styles.cardHead}>
            <View
              style={{ flexDirection: "row", alignItems: "center", gap: 7 }}
            >
              <View style={[styles.ci, { backgroundColor: C.goldBg }]}>
                <Ionicons name="wallet-outline" size={12} color={C.gold} />
              </View>
              <Text style={styles.ct}>This week · ₹750</Text>
            </View>
            <Text style={styles.seeAll}>See all →</Text>
          </View>
          {expenses.map((e) => (
            <View key={e.id} style={styles.row}>
              <View style={[styles.edot, { backgroundColor: e.dotColor }]} />
              <View style={{ flex: 1 }}>
                <Text style={styles.rl}>{e.name}</Text>
                <Text style={styles.rm}>{e.sub}</Text>
              </View>
              <Text style={styles.eamt}>{e.amount}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

export default Dashboard

// ─── Styles ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.primary },
  scroll: { flex: 1, backgroundColor: C.bg },

  // Hero
  hero: { backgroundColor: C.primary, paddingHorizontal: 18, paddingTop: 18 },
  heroTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 18,
  },
  heroName: { fontSize: 22, fontWeight: "500", color: "#fff" },
  heroSub: { fontSize: 12, color: "rgba(255,255,255,0.6)", marginTop: 3 },
  heroAv: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "rgba(255,255,255,0.15)",
    borderWidth: 1.5,
    borderColor: "rgba(255,255,255,0.4)",
    alignItems: "center",
    justifyContent: "center",
  },

  // Stat strip
  statStrip: { flexDirection: "row" },
  ss: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 10,
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.12)",
  },
  ssVal: { fontSize: 18, fontWeight: "500", color: "#fff" },
  ssLbl: { fontSize: 10, color: "rgba(255,255,255,0.55)", marginTop: 3 },

  // Quick add
  qa: {
    backgroundColor: C.card,
    borderWidth: 0.5,
    borderColor: C.border,
    borderRadius: 20,
    paddingVertical: 7,
    paddingHorizontal: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  qaPlus: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: C.primaryLight,
    alignItems: "center",
    justifyContent: "center",
  },
  qaText: { fontSize: 12, color: C.primary, fontWeight: "500" },

  // Section heading
  sh: {
    fontSize: 11,
    fontWeight: "500",
    color: C.t2,
    textTransform: "uppercase",
    letterSpacing: 0.6,
    marginHorizontal: 14,
    marginBottom: 8,
  },

  // Family bar
  fcard: {
    backgroundColor: C.card,
    borderWidth: 0.5,
    borderColor: C.border,
    borderRadius: 14,
    padding: 11,
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
    width: 152,
  },
  fn: { fontSize: 13, fontWeight: "500", color: C.t1 },
  fl: { fontSize: 10, color: C.t3, marginTop: 2 },
  ldot: { width: 7, height: 7, borderRadius: 4 },

  // Smart Grocery
  gcard: {
    backgroundColor: C.card,
    borderWidth: 0.5,
    borderColor: C.primaryBorder,
    borderRadius: 16,
    marginHorizontal: 14,
    overflow: "hidden",
  },
  ghead: { paddingHorizontal: 15, paddingVertical: 13 },
  gheadTitle: { fontSize: 13, fontWeight: "500", color: "#fff" },
  gpill: {
    backgroundColor: "rgba(255,255,255,0.18)",
    borderWidth: 0.5,
    borderColor: "rgba(255,255,255,0.3)",
    borderRadius: 10,
    paddingHorizontal: 9,
    paddingVertical: 2,
  },
  gpillText: { fontSize: 10, color: "#fff" },
  gtab: {
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderBottomWidth: 2.5,
    borderBottomColor: "transparent",
    width: 85,
  },
  gtabActive: { borderBottomColor: C.primary, backgroundColor: C.card },
  gtn: { fontSize: 10, fontWeight: "500", color: C.t2, marginTop: 3 },
  gtl: {
    fontSize: 9,
    color: C.t3,
    marginTop: 1,
    maxWidth: 65,
    textAlign: "center",
  },
  gitems: {
    paddingHorizontal: 15,
    paddingTop: 10,
    paddingBottom: 12,
    backgroundColor: C.card,
  },
  gsl: {
    fontSize: 10,
    fontWeight: "500",
    color: C.primary,
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginTop: 6,
    marginBottom: 5,
    paddingBottom: 5,
    borderBottomWidth: 0.5,
    borderBottomColor: C.primaryBorder,
  },
  gi: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingVertical: 8,
    borderBottomWidth: 0.5,
    borderBottomColor: C.divider,
  },
  gcb: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 1.5,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  gin: { flex: 1, fontSize: 14, color: C.t1 },
  giq: { fontSize: 12, color: C.t3 },
  gfoot: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderTopWidth: 0.5,
    borderTopColor: C.primaryBorder,
    backgroundColor: C.primarySoft,
  },
  gfootTxt: { fontSize: 12, color: C.t2 },
  gadd: {
    backgroundColor: C.primary,
    borderRadius: 10,
    paddingHorizontal: 13,
    paddingVertical: 6,
  },
  gaddTxt: { fontSize: 12, color: "#fff", fontWeight: "500" },

  // Two column layout
  twoCol: { flexDirection: "row", gap: 10, paddingHorizontal: 14 },
  halfCard: {
    flex: 1,
    backgroundColor: C.card,
    borderWidth: 0.5,
    borderColor: C.border,
    borderRadius: 14,
    overflow: "hidden",
  },
  hch: {
    paddingHorizontal: 13,
    paddingVertical: 11,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    borderBottomWidth: 0.5,
    borderBottomColor: C.border,
  },
  hci: {
    width: 20,
    height: 20,
    borderRadius: 6,
    alignItems: "center",
    justifyContent: "center",
  },
  hct: {
    fontSize: 10,
    fontWeight: "500",
    color: C.t2,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  hcRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 13,
    paddingVertical: 8,
    borderBottomWidth: 0.5,
    borderBottomColor: C.divider,
  },
  hcText: { fontSize: 12, color: C.t1 },
  hcMeta: { fontSize: 10, color: C.t3, marginTop: 1 },
  cbox: {
    width: 17,
    height: 17,
    borderRadius: 5,
    borderWidth: 1.5,
    borderColor: C.border,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  rdot: { width: 6, height: 6, borderRadius: 3, flexShrink: 0 },
  badge: { paddingHorizontal: 6, paddingVertical: 2, borderRadius: 7 },
  badgeText: { fontSize: 9, fontWeight: "500" },

  // Card
  card: {
    backgroundColor: C.card,
    borderWidth: 0.5,
    borderColor: C.border,
    borderRadius: 14,
    marginHorizontal: 14,
    overflow: "hidden",
    marginBottom: 60
  },
  cardHead: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 14,
    paddingTop: 12,
    paddingBottom: 8,
  },
  ci: {
    width: 22,
    height: 22,
    borderRadius: 6,
    alignItems: "center",
    justifyContent: "center",
  },
  ct: {
    fontSize: 10,
    fontWeight: "500",
    color: C.t2,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  seeAll: { fontSize: 12, color: C.primary, fontWeight: "500" },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderTopWidth: 0.5,
    borderTopColor: C.border,
  },
  rl: { fontSize: 14, color: C.t1 },
  rm: { fontSize: 11, color: C.t3, marginTop: 1 },
  edot: { width: 8, height: 8, borderRadius: 4 },
  eamt: { fontSize: 14, fontWeight: "500", color: C.t1 },

  // Bottom nav
  nav: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingTop: 10,
    paddingBottom: 16,
    backgroundColor: C.card,
    borderTopWidth: 0.5,
    borderTopColor: C.border,
  },
  ni: { flex: 1, alignItems: "center", gap: 3 },
  niLbl: { fontSize: 10, color: C.t3 },
  niDot: { width: 4, height: 4, borderRadius: 2, backgroundColor: C.primary },
})
