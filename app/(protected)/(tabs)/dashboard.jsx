import React, { useState, useRef, useEffect } from "react"
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Modal,
  Animated,
  Dimensions,
  Platform,
  Alert,
  TextInput,
} from "react-native"
import { LinearGradient } from "expo-linear-gradient"
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons"
import { SafeAreaView } from "react-native-safe-area-context"

const { width: SW } = Dimensions.get("window")

const T = {
  g900: "#1B5E20",
  g800: "#2E7D32",
  g700: "#388E3C",
  g500: "#4CAF50",
  g300: "#81C784",
  g100: "#C8E6C9",
  bg: "#0F1A10",
  surface: "#17231A",
  card: "#1E2D20",
  cardAlt: "#243028",
  border: "#2A3D2C",
  line: "#233226",
  textW: "#ECFAED",
  textM: "#8DB892",
  textD: "#4E7452",
  amber: "#FFB300",
  red: "#EF5350",
  blue: "#42A5F5",
  purple: "#AB47BC",
  white: "#FFFFFF",
}

const TASKS = [
  { id: 1, text: "Buy milk", done: true, tag: "Grocery" },
  { id: 2, text: "Pay EB bill", done: false, tag: "Bills" },
  { id: 3, text: "Call plumber", done: false, tag: "Home" },
]

const EXPENSES = [
  {
    id: 1,
    label: "Groceries",
    amt: 450,
    icon: "cart",
    color: T.g500,
    location: "Hyderabad",
  },
  {
    id: 2,
    label: "Fuel",
    amt: 300,
    icon: "gas-station",
    color: T.amber,
    location: "Goa",
  },
  {
    id: 3,
    label: "Electricity",
    amt: 1200,
    icon: "lightning-bolt",
    color: T.red,
    location: "Hyderabad",
  },
]

const INITIAL_GROCERY = [
  {
    id: 1,
    name: "Milk",
    quantity: "2L",
    addedBy: "Mom",
    location: "Hyderabad",
    status: "pending",
    timestamp: "10:30 AM",
  },
  {
    id: 2,
    name: "Rice",
    quantity: "5kg",
    addedBy: "Dad",
    location: "Hyderabad",
    status: "pending",
    timestamp: "9:15 AM",
  },
  {
    id: 3,
    name: "Eggs",
    quantity: "12pcs",
    addedBy: "Aravind",
    location: "Goa",
    status: "pending",
    timestamp: "8:45 AM",
  },
  {
    id: 4,
    name: "Bread",
    quantity: "2 packs",
    addedBy: "Sister",
    location: "Goa",
    status: "completed",
    timestamp: "Yesterday",
  },
  {
    id: 5,
    name: "Butter",
    quantity: "500g",
    addedBy: "Mom",
    location: "Hyderabad",
    status: "pending",
    timestamp: "Yesterday",
  },
]

const REMINDERS = [
  { id: 1, text: "Rent due tomorrow", urgent: true, icon: "home-city-outline" },
  {
    id: 2,
    text: "Mom's birthday",
    urgent: false,
    icon: "cake-variant-outline",
  },
  { id: 3, text: "Car service due", urgent: false, icon: "car-wrench" },
]

const QUICK_ADD = [
  { key: "Task", icon: "checkmark-done-circle-outline", color: T.g500 },
  { key: "Expense", icon: "cash-outline", color: T.red },
  { key: "Reminder", icon: "notifications-outline", color: T.amber },
]

const FAMILY_MEMBERS = [
  { id: 1, name: "Mom", location: "Hyderabad", emoji: "👩" },
  { id: 2, name: "Dad", location: "Hyderabad", emoji: "👨" },
  { id: 3, name: "Aravind", location: "Goa", emoji: "👦" },
  { id: 4, name: "Sister", location: "Goa", emoji: "👧" },
]

const CURRENT_USER = { name: "Aravind", location: "Goa" }

function TagPill({ label }) {
  const map = { Grocery: T.g500, Bills: T.amber, Home: T.blue }
  const c = map[label] ?? T.g300
  return (
    <View
      style={[tp.wrap, { borderColor: c + "40", backgroundColor: c + "18" }]}
    >
      <Text style={[tp.text, { color: c }]}>{label}</Text>
    </View>
  )
}

const tp = StyleSheet.create({
  wrap: {
    borderRadius: 5,
    borderWidth: 1,
    paddingHorizontal: 7,
    paddingVertical: 2,
    alignSelf: "flex-start",
  },
  text: { fontSize: 9, fontWeight: "700", letterSpacing: 0.5 },
})

function CountUp({ value, style }) {
  const anim = useRef(new Animated.Value(0)).current
  const [display, setDisplay] = useState(0)
  useEffect(() => {
    Animated.timing(anim, {
      toValue: value,
      duration: 900,
      useNativeDriver: false,
    }).start()
    const id = anim.addListener(({ value: v }) => setDisplay(Math.floor(v)))
    return () => anim.removeListener(id)
  }, [value])
  return <Text style={style}>₹{display.toLocaleString("en-IN")}</Text>
}

function SectionHead({ icon, label, color, action }) {
  return (
    <View style={sh.wrap}>
      <MaterialCommunityIcons name={icon} size={14} color={color} />
      <Text style={[sh.label, { color }]}>{label}</Text>
      <View style={sh.line} />
      {action && <Text style={[sh.action, { color }]}>{action}</Text>}
    </View>
  )
}

const sh = StyleSheet.create({
  wrap: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 8,
    marginTop: 20,
  },
  label: { fontSize: 11, fontWeight: "800", letterSpacing: 1.2 },
  line: { flex: 1, height: 1, backgroundColor: T.border },
  action: { fontSize: 11, fontWeight: "700" },
})

function TaskRow({ task, onToggle, last }) {
  const scale = useRef(new Animated.Value(1)).current
  const press = () => {
    Animated.sequence([
      Animated.timing(scale, {
        toValue: 0.95,
        duration: 70,
        useNativeDriver: true,
      }),
      Animated.timing(scale, {
        toValue: 1,
        duration: 90,
        useNativeDriver: true,
      }),
    ]).start(() => onToggle(task.id))
  }
  return (
    <Animated.View style={{ transform: [{ scale }] }}>
      <TouchableOpacity
        style={[tr.row, !last && tr.border]}
        onPress={press}
        activeOpacity={0.9}
      >
        <View style={[tr.check, task.done && tr.checkDone]}>
          {task.done && <Ionicons name="checkmark" size={10} color={T.bg} />}
        </View>
        <View style={tr.mid}>
          <Text style={[tr.txt, task.done && tr.txtDone]}>{task.text}</Text>
          <TagPill label={task.tag} />
        </View>
        {!task.done && (
          <Ionicons name="chevron-forward" size={14} color={T.textD} />
        )}
      </TouchableOpacity>
    </Animated.View>
  )
}

const tr = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 13,
    gap: 12,
  },
  border: { borderBottomWidth: 1, borderBottomColor: T.line },
  check: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: T.g500,
    justifyContent: "center",
    alignItems: "center",
  },
  checkDone: { backgroundColor: T.g500, borderColor: T.g500 },
  mid: { flex: 1, gap: 5 },
  txt: { fontSize: 14, color: T.textW, fontWeight: "500" },
  txtDone: { textDecorationLine: "line-through", color: T.textD },
})

function ExpenseRow({ item, last }) {
  return (
    <View style={[er.row, !last && er.border]}>
      <View style={[er.icon, { backgroundColor: item.color + "1A" }]}>
        <MaterialCommunityIcons name={item.icon} size={17} color={item.color} />
      </View>
      <View style={er.info}>
        <Text style={er.label}>{item.label}</Text>
        <Text style={er.location}>📍 {item.location}</Text>
      </View>
      <Text style={[er.amt, { color: item.color }]}>
        ₹{item.amt.toLocaleString("en-IN")}
      </Text>
    </View>
  )
}

const er = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    gap: 12,
  },
  border: { borderBottomWidth: 1, borderBottomColor: T.line },
  icon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  info: { flex: 1 },
  label: { fontSize: 14, color: T.textW, fontWeight: "500" },
  location: { fontSize: 10, color: T.textD, marginTop: 2 },
  amt: { fontSize: 15, fontWeight: "800" },
})

function GroceryItem({ item, currentUserLocation, onToggle }) {
  const isCurrentUserCity = item.location === currentUserLocation
  return (
    <TouchableOpacity
      style={[gr.row, item.status === "completed" && gr.rowCompleted]}
      onPress={() => onToggle(item.id)}
      activeOpacity={0.7}
    >
      <View style={gr.content}>
        <View style={gr.header}>
          <Text
            style={[gr.name, item.status === "completed" && gr.nameCompleted]}
          >
            {item.name}
          </Text>
          <Text style={gr.quantity}>{item.quantity}</Text>
        </View>
        <View style={gr.meta}>
          <Text style={gr.metaText}>
            Added by {item.addedBy} • {item.timestamp}
          </Text>
          {!isCurrentUserCity && (
            <View style={gr.differentCityBadge}>
              <Text style={gr.differentCityText}>📍 {item.location}</Text>
            </View>
          )}
          {item.status === "completed" && (
            <Text style={gr.completedBadge}>✓ Purchased</Text>
          )}
        </View>
      </View>
      {item.status !== "completed" && isCurrentUserCity && (
        <View style={gr.checkButton}>
          <Text style={gr.checkText}>✓</Text>
        </View>
      )}
      {item.status !== "completed" && !isCurrentUserCity && (
        <View style={gr.warningButton}>
          <MaterialCommunityIcons
            name="alert-circle"
            size={20}
            color={T.amber}
          />
        </View>
      )}
    </TouchableOpacity>
  )
}

const gr = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: T.line,
  },
  rowCompleted: { opacity: 0.6 },
  content: { flex: 1 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 4,
  },
  name: { fontSize: 14, fontWeight: "600", color: T.textW },
  nameCompleted: { textDecorationLine: "line-through", color: T.textD },
  quantity: { fontSize: 12, color: T.textM },
  meta: { flexDirection: "row", alignItems: "center", gap: 8 },
  metaText: { fontSize: 10, color: T.textD },
  differentCityBadge: {
    backgroundColor: T.amber + "22",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  differentCityText: { fontSize: 9, color: T.amber, fontWeight: "600" },
  completedBadge: { fontSize: 9, color: T.g500, fontWeight: "600" },
  checkButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: T.g500 + "20",
    justifyContent: "center",
    alignItems: "center",
  },
  checkText: { fontSize: 14, color: T.g500, fontWeight: "bold" },
  warningButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: T.amber + "20",
    justifyContent: "center",
    alignItems: "center",
  },
})

function AddGroceryModal({ visible, onClose, onAdd, currentUser }) {
  const [itemName, setItemName] = useState("")
  const [quantity, setQuantity] = useState("")
  const y = useRef(new Animated.Value(400)).current
  const op = useRef(new Animated.Value(0)).current

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.timing(op, {
          toValue: 1,
          duration: 180,
          useNativeDriver: true,
        }),
        Animated.spring(y, {
          toValue: 0,
          friction: 9,
          tension: 80,
          useNativeDriver: true,
        }),
      ]).start()
    } else {
      Animated.parallel([
        Animated.timing(op, {
          toValue: 0,
          duration: 140,
          useNativeDriver: true,
        }),
        Animated.timing(y, {
          toValue: 400,
          duration: 160,
          useNativeDriver: true,
        }),
      ]).start()
      setItemName("")
      setQuantity("")
    }
  }, [visible])

  const handleAdd = () => {
    if (!itemName.trim() || !quantity.trim()) {
      Alert.alert("Error", "Please fill all fields")
      return
    }
    onAdd(itemName, quantity)
    onClose()
  }

  const citySuggestions = {
    Hyderabad: [
      { name: "Biryani Masala", quantity: "200g" },
      { name: "Mangoes", quantity: "2kg" },
      { name: "Curd", quantity: "1kg" },
      { name: "Idly Batter", quantity: "2kg" },
    ],
    Goa: [
      { name: "Kingfish", quantity: "1kg" },
      { name: "Coconut", quantity: "3pcs" },
      { name: "Cashew Nuts", quantity: "500g" },
      { name: "Prawns", quantity: "500g" },
    ],
  }

  const suggestions = citySuggestions[currentUser.location] || [
    { name: "Vegetables", quantity: "2kg" },
  ]

  return (
    <Modal
      transparent
      visible={visible}
      animationType="none"
      onRequestClose={onClose}
    >
      <Animated.View style={[S.overlay, { opacity: op }]}>
        <TouchableOpacity
          style={StyleSheet.absoluteFill}
          onPress={onClose}
          activeOpacity={1}
        />
        <Animated.View style={[S.sheet, { transform: [{ translateY: y }] }]}>
          <View style={S.sheetHandle} />
          <Text style={S.sheetTitle}>Add Grocery Item</Text>
          <View style={S.locationBadge}>
            <Text style={S.locationBadgeText}>
              📍 Adding for: {currentUser.location}
            </Text>
          </View>
          <TextInput
            style={S.input}
            placeholder="Item name"
            placeholderTextColor={T.textD}
            value={itemName}
            onChangeText={setItemName}
          />
          <TextInput
            style={S.input}
            placeholder="Quantity (e.g., 2L, 1kg)"
            placeholderTextColor={T.textD}
            value={quantity}
            onChangeText={setQuantity}
          />
          <Text style={S.suggestionTitle}>
            💡 Suggested for {currentUser.location}:
          </Text>
          <View style={S.suggestionGrid}>
            {suggestions.map((suggestion, index) => (
              <TouchableOpacity
                key={index}
                style={S.suggestionChip}
                onPress={() => {
                  setItemName(suggestion.name)
                  setQuantity(suggestion.quantity)
                }}
              >
                <Text style={S.suggestionChipText}>
                  {suggestion.name} ({suggestion.quantity})
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          <View style={S.modalButtons}>
            <TouchableOpacity
              style={[S.modalButton, S.cancelButton]}
              onPress={onClose}
            >
              <Text style={S.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[S.modalButton, S.addButton]}
              onPress={handleAdd}
            >
              <Text style={S.addButtonText}>Add Item</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>
      </Animated.View>
    </Modal>
  )
}

function ReminderRow({ item, last }) {
  return (
    <View style={[rr.row, !last && rr.border]}>
      <View
        style={[
          rr.icon,
          { backgroundColor: item.urgent ? T.amber + "22" : T.purple + "1A" },
        ]}
      >
        <MaterialCommunityIcons
          name={item.icon}
          size={16}
          color={item.urgent ? T.amber : T.purple}
        />
      </View>
      <Text style={[rr.txt, item.urgent && { color: T.textW }]}>
        {item.text}
      </Text>
      {item.urgent && (
        <View style={rr.badge}>
          <Text style={rr.badgeTxt}>!</Text>
        </View>
      )}
    </View>
  )
}

const rr = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    gap: 12,
  },
  border: { borderBottomWidth: 1, borderBottomColor: T.line },
  icon: {
    width: 34,
    height: 34,
    borderRadius: 9,
    justifyContent: "center",
    alignItems: "center",
  },
  txt: { flex: 1, fontSize: 14, color: T.textM, fontWeight: "500" },
  badge: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: T.amber,
    justifyContent: "center",
    alignItems: "center",
  },
  badgeTxt: { color: T.bg, fontSize: 12, fontWeight: "900" },
})

function QuickAddModal({ visible, onClose }) {
  const y = useRef(new Animated.Value(400)).current
  const op = useRef(new Animated.Value(0)).current
  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.timing(op, {
          toValue: 1,
          duration: 180,
          useNativeDriver: true,
        }),
        Animated.spring(y, {
          toValue: 0,
          friction: 9,
          tension: 80,
          useNativeDriver: true,
        }),
      ]).start()
    } else {
      Animated.parallel([
        Animated.timing(op, {
          toValue: 0,
          duration: 140,
          useNativeDriver: true,
        }),
        Animated.timing(y, {
          toValue: 400,
          duration: 160,
          useNativeDriver: true,
        }),
      ]).start()
    }
  }, [visible])

  return (
    <Modal
      transparent
      visible={visible}
      animationType="none"
      onRequestClose={onClose}
    >
      <Animated.View style={[S.overlay, { opacity: op }]}>
        <TouchableOpacity
          style={StyleSheet.absoluteFill}
          onPress={onClose}
          activeOpacity={1}
        />
        <Animated.View style={[S.sheet, { transform: [{ translateY: y }] }]}>
          <View style={S.sheetHandle} />
          <Text style={S.sheetTitle}>Quick Add</Text>
          <View style={S.sheetGrid}>
            {QUICK_ADD.map((q) => (
              <TouchableOpacity
                key={q.key}
                style={[S.sheetBtn, { borderColor: q.color + "40" }]}
                onPress={onClose}
                activeOpacity={0.7}
              >
                <LinearGradient
                  colors={[q.color + "28", q.color + "08"]}
                  style={S.sheetBtnInner}
                >
                  <Ionicons name={q.icon} size={28} color={q.color} />
                  <Text style={[S.sheetBtnLabel, { color: q.color }]}>
                    {q.key}
                  </Text>
                </LinearGradient>
              </TouchableOpacity>
            ))}
          </View>
        </Animated.View>
      </Animated.View>
    </Modal>
  )
}

export default function HomeScreen() {
  const [tasks, setTasks] = useState(TASKS)
  const [groceryItems, setGroceryItems] = useState(INITIAL_GROCERY)
  const [modal, setModal] = useState(false)
  const [groceryModal, setGroceryModal] = useState(false)

  const done = tasks.filter((t) => t.done).length
  const pct = done / tasks.length
  const pendingInMyCity = groceryItems.filter(
    (i) => i.location === CURRENT_USER.location && i.status === "pending",
  ).length

  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
  })

  const toggle = (id) =>
    setTasks((p) => p.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))

  const toggleGrocery = (id) => {
    const item = groceryItems.find((i) => i.id === id)
    if (item.location !== CURRENT_USER.location) {
      Alert.alert(
        "⚠️ Different Location",
        `This item was added in ${item.location}. Only family members in ${item.location} should mark it as purchased.`,
        [{ text: "OK" }],
      )
      return
    }
    setGroceryItems((prev) =>
      prev.map((i) =>
        i.id === id
          ? { ...i, status: i.status === "pending" ? "completed" : "pending" }
          : i,
      ),
    )
  }

  const addGroceryItem = (name, quantity) => {
    const existingItem = groceryItems.find(
      (i) =>
        i.name.toLowerCase() === name.toLowerCase() &&
        i.location === CURRENT_USER.location &&
        i.status === "pending",
    )

    if (existingItem) {
      Alert.alert(
        "⚠️ Item Already Exists",
        `${name} is already in the grocery list for ${CURRENT_USER.location} (added by ${existingItem.addedBy}).`,
        [{ text: "OK" }],
      )
      return
    }

    const newItem = {
      id: Date.now(),
      name,
      quantity,
      addedBy: CURRENT_USER.name,
      location: CURRENT_USER.location,
      status: "pending",
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    }
    setGroceryItems([newItem, ...groceryItems])
    Alert.alert(
      "✅ Item Added",
      `${name} (${quantity}) added for ${CURRENT_USER.location}`,
    )
  }

  const groceryByCity = groceryItems.reduce((acc, item) => {
    if (!acc[item.location]) acc[item.location] = []
    acc[item.location].push(item)
    return acc
  }, {})

  const cities = Object.keys(groceryByCity)

  const fadeAnims = useRef(
    [0, 1, 2, 3].map(() => new Animated.Value(0)),
  ).current
  useEffect(() => {
    Animated.stagger(
      100,
      fadeAnims.map((a) =>
        Animated.timing(a, {
          toValue: 1,
          duration: 450,
          useNativeDriver: true,
        }),
      ),
    ).start()
  }, [])

  return (
    <SafeAreaView style={S.safe} edges={["top"]}>
      <View style={S.topBar}>
        <View>
          <Text style={S.topEye}>DIGI HOME</Text>
          <Text style={S.topHi}>Hi, {CURRENT_USER.name} 👋</Text>
        </View>
        <View style={S.topRight}>
          <View style={S.cityBadge}>
            <Text style={S.cityBadgeText}>📍 {CURRENT_USER.location}</Text>
          </View>
          <TouchableOpacity style={S.avatarWrap} activeOpacity={0.8}>
            <LinearGradient colors={[T.g700, T.g900]} style={S.avatar}>
              <Text style={S.avatarTxt}>{CURRENT_USER.name.charAt(0)}</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        style={S.scroll}
        contentContainerStyle={S.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View style={{ opacity: fadeAnims[0] }}>
          <LinearGradient
            colors={[T.g800, T.g900]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={S.heroCard}
          >
            <View style={S.heroBubble1} />
            <View style={S.heroBubble2} />
            <View style={S.heroLeft}>
              <Text style={S.heroDate}>{today}</Text>
              <Text style={S.heroLabel}>Tasks Today</Text>
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "baseline",
                  gap: 4,
                  marginTop: 4,
                }}
              >
                <Text style={S.heroCountBig}>{done}</Text>
                <Text style={S.heroCountOf}>/ {tasks.length} done</Text>
              </View>
              <View style={S.heroBar}>
                <View style={[S.heroFill, { width: `${pct * 100}%` }]} />
              </View>
              <TouchableOpacity
                style={S.heroAddBtn}
                onPress={() => setModal(true)}
                activeOpacity={0.8}
              >
                <Ionicons name="add-circle" size={16} color={T.g800} />
                <Text style={S.heroAddTxt}>Add New</Text>
              </TouchableOpacity>
            </View>
            <View style={S.ringWrap}>
              <View style={S.ringTrack} />
              <View
                style={[
                  S.ringArc,
                  { transform: [{ rotate: `${pct * 360 - 90}deg` }] },
                ]}
              />
              <View style={S.ringCenter}>
                <Text style={S.ringPct}>{Math.round(pct * 100)}%</Text>
                <Text style={S.ringLbl}>done</Text>
              </View>
            </View>
          </LinearGradient>
        </Animated.View>

        <Animated.View style={[S.statsRow, { opacity: fadeAnims[0] }]}>
          {[
            {
              label: "Spent",
              value: "₹1,950",
              color: T.red,
              icon: "cash-outline",
            },
            {
              label: `In ${CURRENT_USER.location}`,
              value: `${pendingInMyCity}`,
              color: T.blue,
              icon: "cart-outline",
            },
            {
              label: "Alerts",
              value: `${REMINDERS.length}`,
              color: T.amber,
              icon: "bell-outline",
            },
          ].map((s) => (
            <View key={s.label} style={S.statCard}>
              <View
                style={[S.statIconWrap, { backgroundColor: s.color + "1A" }]}
              >
                <Ionicons name={s.icon} size={15} color={s.color} />
              </View>
              <Text style={S.statVal}>{s.value}</Text>
              <Text style={S.statLbl}>{s.label}</Text>
            </View>
          ))}
        </Animated.View>

        <Animated.View style={{ opacity: fadeAnims[1] }}>
          <SectionHead
            icon="calendar-today"
            label="TODAY"
            color={T.g300}
            action="See All"
          />
          <View style={S.card}>
            {tasks.map((task, i) => (
              <TaskRow
                key={task.id}
                task={task}
                onToggle={toggle}
                last={i === tasks.length - 1}
              />
            ))}
          </View>
        </Animated.View>

        <Animated.View style={{ opacity: fadeAnims[2] }}>
          <SectionHead
            icon="cash-multiple"
            label="RECENT EXPENSES"
            color={T.red}
            action="History"
          />
          <View style={S.card}>
            {EXPENSES.map((e, i) => (
              <ExpenseRow
                key={e.id}
                item={e}
                last={i === EXPENSES.length - 1}
              />
            ))}
            <View style={S.expTotal}>
              <Text style={S.expTotalLabel}>Week total</Text>
              <CountUp value={1950} style={S.expTotalVal} />
            </View>
          </View>
        </Animated.View>

        <Animated.View style={{ opacity: fadeAnims[2] }}>
          <View style={S.groceryHeader}>
            <SectionHead
              icon="cart-outline"
              label="GROCERY LISTS"
              color={T.blue}
            />
            <TouchableOpacity
              onPress={() => setGroceryModal(true)}
              style={S.addGroceryBtn}
            >
              <Text style={[S.groceryAddText, { color: T.blue }]}>
                + Add Item
              </Text>
            </TouchableOpacity>
          </View>
          <View style={S.card}>
            {cities.map((city) => (
              <View key={city} style={S.citySection}>
                <View style={S.cityHeader}>
                  <Text style={S.cityName}>📍 {city}</Text>
                  <Text style={S.itemCount}>
                    {groceryByCity[city].length} items
                  </Text>
                </View>
                {groceryByCity[city].map((item) => (
                  <GroceryItem
                    key={item.id}
                    item={item}
                    currentUserLocation={CURRENT_USER.location}
                    onToggle={toggleGrocery}
                  />
                ))}
              </View>
            ))}
          </View>
        </Animated.View>

        <Animated.View style={{ opacity: fadeAnims[3], marginBottom: 36 }}>
          <SectionHead
            icon="bell-ring-outline"
            label="REMINDERS"
            color={T.amber}
            action="Manage"
          />
          <View style={[S.card, { marginBottom: 45 }]}>
            {REMINDERS.map((r, i) => (
              <ReminderRow
                key={r.id}
                item={r}
                last={i === REMINDERS.length - 1}
              />
            ))}
          </View>
        </Animated.View>
      </ScrollView>

      <QuickAddModal visible={modal} onClose={() => setModal(false)} />
      <AddGroceryModal
        visible={groceryModal}
        onClose={() => setGroceryModal(false)}
        onAdd={addGroceryItem}
        currentUser={CURRENT_USER}
      />
    </SafeAreaView>
  )
}

const S = StyleSheet.create({
  safe: { flex: 1, backgroundColor: T.bg },
  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 6,
    paddingBottom: 14,
    backgroundColor: T.bg,
    borderBottomWidth: 1,
    borderBottomColor: T.border,
  },
  topEye: {
    fontSize: 9,
    fontWeight: "800",
    color: T.g500,
    letterSpacing: 2.5,
    marginBottom: 2,
  },
  topHi: { fontSize: 20, fontWeight: "800", color: T.textW },
  topRight: { flexDirection: "row", alignItems: "center", gap: 10 },
  cityBadge: {
    backgroundColor: T.g500 + "20",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  cityBadgeText: { fontSize: 11, fontWeight: "500", color: T.g300 },
  avatarWrap: {
    shadowColor: T.g500,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.4,
    shadowRadius: 6,
    elevation: 4,
  },
  avatar: {
    width: 38,
    height: 38,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  avatarTxt: { color: T.textW, fontWeight: "900", fontSize: 16 },
  scroll: { flex: 1, backgroundColor: T.bg },
  scrollContent: { paddingHorizontal: 18, paddingTop: 18 },
  heroCard: {
    borderRadius: 22,
    padding: 22,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    overflow: "hidden",
    borderWidth: 1,
    borderColor: T.g700 + "60",
  },
  heroBubble1: {
    position: "absolute",
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: T.g700 + "30",
    top: -40,
    right: 30,
  },
  heroBubble2: {
    position: "absolute",
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: T.g500 + "18",
    bottom: -20,
    left: 80,
  },
  heroLeft: { flex: 1, gap: 4 },
  heroDate: { fontSize: 11, color: T.g300, fontWeight: "600", marginBottom: 2 },
  heroLabel: {
    fontSize: 12,
    color: T.g100 + "BB",
    fontWeight: "600",
    letterSpacing: 0.5,
  },
  heroCountBig: {
    fontSize: 38,
    fontWeight: "900",
    color: T.textW,
    lineHeight: 44,
  },
  heroCountOf: { fontSize: 16, color: T.g300, fontWeight: "600" },
  heroBar: {
    width: "70%",
    height: 5,
    backgroundColor: T.g900,
    borderRadius: 3,
    marginTop: 10,
    overflow: "hidden",
  },
  heroFill: { height: "100%", backgroundColor: T.g300, borderRadius: 3 },
  heroAddBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: T.g100,
    alignSelf: "flex-start",
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 7,
    marginTop: 14,
  },
  heroAddTxt: { fontSize: 13, fontWeight: "700", color: T.g800 },
  ringWrap: {
    width: 76,
    height: 76,
    alignItems: "center",
    justifyContent: "center",
  },
  ringTrack: {
    position: "absolute",
    width: 76,
    height: 76,
    borderRadius: 38,
    borderWidth: 7,
    borderColor: T.g900,
  },
  ringArc: {
    position: "absolute",
    width: 76,
    height: 76,
    borderRadius: 38,
    borderWidth: 7,
    borderColor: "transparent",
    borderTopColor: "#A5D6A7",
  },
  ringCenter: { alignItems: "center" },
  ringPct: { fontSize: 14, fontWeight: "900", color: T.textW },
  ringLbl: { fontSize: 9, fontWeight: "600", color: T.g300 },
  statsRow: { flexDirection: "row", gap: 10, marginTop: 12 },
  statCard: {
    flex: 1,
    backgroundColor: T.card,
    borderRadius: 14,
    padding: 12,
    alignItems: "center",
    gap: 4,
    borderWidth: 1,
    borderColor: T.border,
  },
  statIconWrap: {
    width: 30,
    height: 30,
    borderRadius: 9,
    justifyContent: "center",
    alignItems: "center",
  },
  statVal: { fontSize: 15, fontWeight: "800", color: T.textW },
  statLbl: { fontSize: 10, color: T.textD, fontWeight: "600" },
  card: {
    backgroundColor: T.card,
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: T.border,
  },
  expTotal: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 11,
    borderTopWidth: 1,
    borderTopColor: T.line,
    marginTop: 4,
  },
  expTotalLabel: { fontSize: 12, color: T.textD, fontWeight: "600" },
  expTotalVal: { fontSize: 16, fontWeight: "900", color: T.red },
  groceryHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  addGroceryBtn: { marginTop: 20, marginRight: 4 },
  groceryAddText: { fontSize: 11, fontWeight: "700" },
  citySection: { marginBottom: 16 },
  cityHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
    paddingBottom: 6,
    borderBottomWidth: 1,
    borderBottomColor: T.line,
  },
  cityName: { fontSize: 13, fontWeight: "700", color: T.textW },
  itemCount: { fontSize: 11, color: T.textD },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.65)",
    justifyContent: "flex-end",
  },
  sheet: {
    backgroundColor: T.surface,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    padding: 24,
    paddingBottom: Platform.OS === "ios" ? 40 : 28,
    borderWidth: 1,
    borderColor: T.border,
  },
  sheetHandle: {
    width: 36,
    height: 4,
    borderRadius: 2,
    backgroundColor: T.border,
    alignSelf: "center",
    marginBottom: 20,
  },
  sheetTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: T.textW,
    marginBottom: 20,
  },
  sheetGrid: { flexDirection: "row", gap: 12 },
  sheetBtn: { flex: 1, borderRadius: 16, borderWidth: 1, overflow: "hidden" },
  sheetBtnInner: { alignItems: "center", paddingVertical: 22, gap: 10 },
  sheetBtnLabel: { fontSize: 13, fontWeight: "700" },
  locationBadge: {
    backgroundColor: T.g500 + "20",
    padding: 12,
    borderRadius: 12,
    marginBottom: 16,
    alignItems: "center",
  },
  locationBadgeText: { fontSize: 14, fontWeight: "500", color: T.g300 },
  input: {
    backgroundColor: T.card,
    borderRadius: 12,
    padding: 12,
    fontSize: 15,
    color: T.textW,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: T.border,
  },
  suggestionTitle: {
    fontSize: 12,
    fontWeight: "600",
    color: T.textM,
    marginBottom: 8,
    marginTop: 8,
  },
  suggestionGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 20,
  },
  suggestionChip: {
    backgroundColor: T.g500 + "20",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
  },
  suggestionChipText: { fontSize: 11, color: T.g300 },
  modalButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
  },
  modalButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
  },
  cancelButton: { backgroundColor: T.cardAlt },
  cancelButtonText: { color: T.textD, fontWeight: "500" },
  addButton: { backgroundColor: T.g700 },
  addButtonText: { color: T.white, fontWeight: "bold" },
})
