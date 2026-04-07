import { Ionicons } from "@expo/vector-icons"
import { useEffect, useRef, useState } from "react"
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native"

// ─── Theme ────────────────────────────────────────────────────────────────────
const C = {
  primary: "#2E7D32",
  primaryDark: "#1B5E20",
  primaryLight: "#E8F5E9",
  primarySoft: "#F1F8E9",
  primaryBorder: "#C8E6C9",
  bg: "#F8FAF8",
  card: "#FFFFFF",
  t1: "#111827",
  t2: "#6B7280",
  t3: "#9CA3AF",
  border: "#E5E7EB",
  divider: "#F3F4F6",
  pinkBg: "#FCE7F3",
  pinkText: "#9D174D",
  blueBg: "#EFF6FF",
  blueText: "#1D4ED8",
  goldBg: "#FFFBEB",
  goldText: "#92400E",
  online: "#66BB6A",
}

// ─── Data ─────────────────────────────────────────────────────────────────────
const MEMBERS = [
  {
    id: "RK",
    name: "Ravi",
    initials: "RK",
    avBg: C.primaryLight,
    avFg: C.primaryDark,
    online: true,
    isMe: true,
  },
  {
    id: "PS",
    name: "Priya",
    initials: "PS",
    avBg: C.pinkBg,
    avFg: C.pinkText,
    online: true,
    isMe: false,
  },
  {
    id: "AK",
    name: "Arun",
    initials: "AK",
    avBg: C.blueBg,
    avFg: C.blueText,
    online: true,
    isMe: false,
  },
  {
    id: "KR",
    name: "Kavya",
    initials: "KR",
    avBg: C.goldBg,
    avFg: C.goldText,
    online: false,
    isMe: false,
  },
]

const MEMBER_MAP = Object.fromEntries(MEMBERS.map((m) => [m.id, m]))

const INITIAL_MESSAGES = [
  {
    id: "1",
    type: "date",
    text: "Today, Thursday 2 Apr",
  },
  {
    id: "2",
    type: "msg",
    senderId: "PS",
    text: "Good morning everyone! I'm near D-Mart now, anyone needs anything?",
    time: "9:14 AM",
    reactions: [{ emoji: "👋", count: 2 }],
  },
  {
    id: "3",
    type: "msg",
    senderId: "AK",
    text: "Morning! Can you grab some pen refills? Blue ones.",
    time: "9:16 AM",
    reactions: [],
  },
  {
    id: "4",
    type: "msg",
    senderId: "RK",
    text: "Priya please also get milk (2 packets) and eggs if possible 🙏",
    time: "9:18 AM",
    reactions: [],
  },
  {
    id: "5",
    type: "msg",
    senderId: "PS",
    text: "Sure! Added to my list 👍",
    time: "9:19 AM",
    reactions: [{ emoji: "❤️", count: 1 }],
  },
  {
    id: "6",
    type: "card",
    cardType: "grocery",
    title: "Priya's list · 3 items",
    subtitle: "Milk · Eggs · Pen refills",
    actionLabel: "View in grocery →",
    time: "9:19 AM",
  },
  {
    id: "7",
    type: "msg",
    senderId: "RK",
    text: "Also reminder — EB bill due today by 6 PM!",
    time: "9:22 AM",
    reactions: [],
    isMe: true,
  },
  {
    id: "8",
    type: "card",
    cardType: "reminder",
    isMe: true,
    title: "EB bill due · Today 6 PM",
    subtitle: "Tap to view reminders →",
    time: "9:22 AM",
  },
  {
    id: "9",
    type: "msg",
    senderId: "AK",
    text: "I'll handle the EB bill today 👌",
    time: "9:24 AM",
    reactions: [{ emoji: "👏", count: 3 }],
  },
]

const QUICK_REPLIES = [
  "👍 Ok",
  "On my way!",
  "Share location",
  "Add to grocery",
  "Set reminder",
]

// ─── Sub-components ───────────────────────────────────────────────────────────
const Avatar = ({ member, size = 28 }) => (
  <View
    style={[
      styles.msgAv,
      {
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: member.avBg,
      },
    ]}
  >
    <Text
      style={[styles.msgAvText, { color: member.avFg, fontSize: size * 0.32 }]}
    >
      {member.initials}
    </Text>
  </View>
)

// Date divider
const DateDivider = ({ text }) => (
  <View style={styles.dateDivider}>
    <Text style={styles.dateDividerText}>{text}</Text>
  </View>
)

// Reaction pills
const Reactions = ({ reactions }) => {
  if (!reactions?.length) return null
  return (
    <View style={styles.reactRow}>
      {reactions.map((r, i) => (
        <TouchableOpacity key={i} style={styles.reactPill} activeOpacity={0.7}>
          <Text style={styles.reactText}>
            {r.emoji} {r.count}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  )
}

// Shared special card (grocery / reminder)
const SpecialCard = ({ item, isMe }) => {
  const isReminder = item.cardType === "reminder"
  return (
    <View
      style={[
        styles.specialCard,
        isMe && { alignSelf: "flex-end" },
        isReminder && {
          backgroundColor: C.primarySoft,
          borderColor: C.primaryBorder,
        },
      ]}
    >
      <View style={styles.scLabel}>
        <Ionicons
          name={isReminder ? "notifications-outline" : "cart-outline"}
          size={11}
          color={isReminder ? C.primary : C.t3}
        />
        <Text style={[styles.scLabelText, isReminder && { color: C.primary }]}>
          {isReminder ? "Reminder shared" : "Grocery list updated"}
        </Text>
      </View>
      <Text style={[styles.scTitle, isReminder && { color: C.primaryDark }]}>
        {item.title}
      </Text>
      <Text style={[styles.scSubtitle, isReminder && { color: C.primary }]}>
        {item.subtitle}
      </Text>
      <TouchableOpacity activeOpacity={0.7}>
        <Text style={styles.scAction}>{item.actionLabel ?? item.subtitle}</Text>
      </TouchableOpacity>
    </View>
  )
}

// Chat bubble
const MessageBubble = ({ item }) => {
  const isMe = item.isMe || item.senderId === "RK"
  const member = item.senderId ? MEMBER_MAP[item.senderId] : null

  if (item.type === "date") return <DateDivider text={item.text} />

  if (item.type === "card") {
    return (
      <View style={[styles.cardRow, isMe && { alignSelf: "flex-end" }]}>
        <SpecialCard item={item} isMe={isMe} />
      </View>
    )
  }

  return (
    <View style={[styles.msgRow, isMe && styles.msgRowMe]}>
      {!isMe && member && <Avatar member={member} size={28} />}

      <View style={styles.bubbleCol}>
        {!isMe && member && (
          <Text style={styles.senderName}>{member.name}</Text>
        )}
        <View
          style={[styles.bubble, isMe ? styles.bubbleMe : styles.bubbleThem]}
        >
          <Text style={[styles.bubbleText, isMe && styles.bubbleTextMe]}>
            {item.text}
          </Text>
          <View style={styles.bubbleMeta}>
            <Text style={[styles.bubbleTime, isMe && styles.bubbleTimeMe]}>
              {item.time}
            </Text>
            {isMe && (
              <Ionicons
                name="checkmark-done"
                size={13}
                color="rgba(255,255,255,0.7)"
              />
            )}
          </View>
        </View>
        <Reactions reactions={item.reactions} />
      </View>

      {isMe && member && <Avatar member={member} size={28} />}
    </View>
  )
}

// Typing indicator
const TypingIndicator = () => {
  const [active, setActive] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setActive((p) => (p + 1) % 3), 400)
    return () => clearInterval(t)
  }, [])
  return (
    <View style={styles.typingRow}>
      <Avatar member={MEMBER_MAP["PS"]} size={28} />
      <View style={styles.typingBubble}>
        {[0, 1, 2].map((i) => (
          <View
            key={i}
            style={[styles.typingDot, active === i && styles.typingDotActive]}
          />
        ))}
      </View>
    </View>
  )
}

// ─── Main Screen ──────────────────────────────────────────────────────────────
const ChatScreen = () => {
  const [messages, setMessages] = useState(INITIAL_MESSAGES)
  const [inputText, setInputText] = useState("")
  const [isTyping, setIsTyping] = useState(true)
  const flatRef = useRef(null)

  const onlineCount = MEMBERS.filter((m) => m.online).length

  const sendMessage = () => {
    const text = inputText.trim()
    if (!text) return

    const newMsg = {
      id: Date.now().toString(),
      type: "msg",
      senderId: "RK",
      text,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      reactions: [],
      isMe: true,
    }
    setMessages((prev) => [...prev, newMsg])
    setInputText("")
    setTimeout(() => flatRef.current?.scrollToEnd({ animated: true }), 100)
  }

  const handleQuickReply = (text) => {
    setInputText(text)
  }

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor={C.primary} />

      {/* ── Top bar ── */}
      <View style={styles.topbar}>
        <View style={styles.tbRow}>
          {/* Group avatar */}
          <View style={styles.tbAvWrap}>
            <View style={styles.tbAv}>
              <Ionicons name="people" size={18} color="#fff" />
            </View>
            <View style={styles.tbOnlineDot} />
          </View>

          <View style={styles.tbInfo}>
            <Text style={styles.tbName}>Kumar Family</Text>
            <View style={styles.tbSubRow}>
              <View style={styles.tbSubDot} />
              <Text style={styles.tbSub}>
                {MEMBERS.length} members · {onlineCount} online
              </Text>
            </View>
          </View>

          {/* Actions */}
          <View style={styles.tbActions}>
            <TouchableOpacity style={styles.tbBtn} activeOpacity={0.8}>
              <Ionicons name="call-outline" size={16} color="#fff" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.tbBtn} activeOpacity={0.8}>
              <Ionicons name="ellipsis-vertical" size={16} color="#fff" />
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* ── Members strip ── */}
      <View style={styles.membersStrip}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.membersContent}
        >
          {MEMBERS.map((m) => (
            <TouchableOpacity
              key={m.id}
              style={styles.msItem}
              activeOpacity={0.7}
            >
              <View style={[styles.msAv, { backgroundColor: m.avBg }]}>
                <Text style={[styles.msAvText, { color: m.avFg }]}>
                  {m.initials}
                </Text>
                <View
                  style={[
                    styles.msDot,
                    { backgroundColor: m.online ? C.online : C.t3 },
                  ]}
                />
              </View>
              <Text style={styles.msName}>{m.isMe ? "You" : m.name}</Text>
              {!m.online && <Text style={styles.msOffline}>offline</Text>}
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* ── Messages ── */}
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={0}
      >
        <FlatList
          ref={flatRef}
          data={messages}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <MessageBubble item={item} />}
          contentContainerStyle={styles.msgList}
          showsVerticalScrollIndicator={false}
          onContentSizeChange={() =>
            flatRef.current?.scrollToEnd({ animated: false })
          }
          ListFooterComponent={isTyping ? <TypingIndicator /> : null}
        />

        {/* ── Input area ── */}
        <View style={styles.inputArea}>
          {/* Quick replies */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.quickReplies}
          >
            {QUICK_REPLIES.map((qr) => (
              <TouchableOpacity
                key={qr}
                style={styles.qrPill}
                onPress={() => handleQuickReply(qr)}
                activeOpacity={0.75}
              >
                <Text style={styles.qrText}>{qr}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <View style={styles.inputRow}>
            <TouchableOpacity style={styles.attachBtn} activeOpacity={0.8}>
              <Ionicons name="attach" size={18} color={C.primary} />
            </TouchableOpacity>

            <TextInput
              style={styles.inputBox}
              value={inputText}
              onChangeText={setInputText}
              placeholder="Message family..."
              placeholderTextColor={C.t3}
              onSubmitEditing={sendMessage}
              returnKeyType="send"
              multiline
            />

            <TouchableOpacity
              style={styles.sendBtn}
              onPress={sendMessage}
              activeOpacity={0.85}
            >
              <Ionicons name="send" size={15} color="#fff" />
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}

export default ChatScreen

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.primary },

  // Topbar
  topbar: {
    backgroundColor: C.primary,
    paddingHorizontal: 14,
    paddingTop: 16,
    paddingBottom: 14,
  },
  tbRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  tbAvWrap: { position: "relative" },
  tbAv: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.2)",
    borderWidth: 1.5,
    borderColor: "rgba(255,255,255,0.35)",
    alignItems: "center",
    justifyContent: "center",
  },
  tbOnlineDot: {
    position: "absolute",
    bottom: 1,
    right: 1,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: C.online,
    borderWidth: 2,
    borderColor: C.primary,
  },
  tbInfo: { flex: 1 },
  tbName: { fontSize: 15, fontWeight: "500", color: "#fff" },
  tbSubRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginTop: 2,
  },
  tbSubDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: C.online },
  tbSub: { fontSize: 11, color: "rgba(255,255,255,0.65)" },
  tbActions: { flexDirection: "row", gap: 8 },
  tbBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "rgba(255,255,255,0.15)",
    borderWidth: 0.5,
    borderColor: "rgba(255,255,255,0.3)",
    alignItems: "center",
    justifyContent: "center",
  },

  // Members strip
  membersStrip: {
    backgroundColor: C.card,
    borderBottomWidth: 0.5,
    borderBottomColor: C.border,
  },
  membersContent: { paddingHorizontal: 8, paddingVertical: 10, gap: 0 },
  msItem: { alignItems: "center", paddingHorizontal: 12, gap: 4 },
  msAv: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  msAvText: { fontSize: 13, fontWeight: "500" },
  msDot: {
    position: "absolute",
    bottom: 1,
    right: 1,
    width: 10,
    height: 10,
    borderRadius: 5,
    borderWidth: 2,
    borderColor: C.card,
  },
  msName: { fontSize: 10, color: C.t2 },
  msOffline: { fontSize: 9, color: C.t3 },

  // Messages list
  msgList: {
    paddingHorizontal: 14,
    paddingTop: 12,
    paddingBottom: 8,
    gap: 4,
    backgroundColor: C.bg,
  },

  // Date divider
  dateDivider: { alignItems: "center", marginVertical: 10 },
  dateDividerText: {
    fontSize: 10,
    color: C.t3,
    backgroundColor: C.bg,
    paddingHorizontal: 10,
  },

  // Message row
  msgRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 7,
    maxWidth: "100%",
    marginVertical: 2,
  },
  msgRowMe: { flexDirection: "row-reverse" },

  // Avatar in message
  msgAv: {
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 2,
    flexShrink: 0,
  },
  msgAvText: { fontWeight: "500" },

  // Bubble
  bubbleCol: { maxWidth: "72%", gap: 3 },
  senderName: {
    fontSize: 10,
    fontWeight: "500",
    color: C.primary,
    marginBottom: 2,
    marginLeft: 4,
  },
  bubble: { borderRadius: 16, paddingHorizontal: 12, paddingVertical: 9 },
  bubbleThem: {
    backgroundColor: C.card,
    borderWidth: 0.5,
    borderColor: C.border,
    borderBottomLeftRadius: 4,
  },
  bubbleMe: { backgroundColor: C.primary, borderBottomRightRadius: 4 },
  bubbleText: { fontSize: 13, color: C.t1, lineHeight: 19 },
  bubbleTextMe: { color: "#fff" },
  bubbleMeta: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    gap: 3,
    marginTop: 4,
  },
  bubbleTime: { fontSize: 10, color: C.t3 },
  bubbleTimeMe: { color: "rgba(255,255,255,0.65)" },

  // Reactions
  reactRow: { flexDirection: "row", gap: 5, marginTop: 3, marginLeft: 4 },
  reactPill: {
    backgroundColor: C.card,
    borderWidth: 0.5,
    borderColor: C.border,
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  reactText: { fontSize: 11, color: C.t1 },

  // Card row
  cardRow: { marginVertical: 4, alignSelf: "flex-start" },
  specialCard: {
    backgroundColor: C.card,
    borderWidth: 0.5,
    borderColor: C.border,
    borderRadius: 12,
    padding: 11,
    maxWidth: 260,
  },
  scLabel: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginBottom: 6,
  },
  scLabelText: { fontSize: 10, color: C.t3 },
  scTitle: { fontSize: 13, fontWeight: "500", color: C.t1, marginBottom: 2 },
  scSubtitle: { fontSize: 11, color: C.t2 },
  scAction: { fontSize: 11, color: C.primary, fontWeight: "500", marginTop: 8 },

  // Typing
  typingRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 7,
    marginVertical: 4,
  },
  typingBubble: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: C.card,
    borderWidth: 0.5,
    borderColor: C.border,
    borderRadius: 16,
    borderBottomLeftRadius: 4,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  typingDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: C.t3 },
  typingDotActive: { backgroundColor: C.primary, transform: [{ scale: 1.3 }] },

  // Input area
  inputArea: {
    backgroundColor: C.card,
    borderTopWidth: 0.5,
    borderTopColor: C.border,
    paddingTop: 10,
    paddingBottom: 12,
    paddingHorizontal: 12,
  },
  quickReplies: { gap: 7, marginBottom: 10, paddingBottom: 2 },
  qrPill: {
    backgroundColor: C.primarySoft,
    borderWidth: 0.5,
    borderColor: C.primaryBorder,
    borderRadius: 16,
    paddingHorizontal: 13,
    paddingVertical: 6,
  },
  qrText: { fontSize: 12, color: C.primaryDark, fontWeight: "500" },

  inputRow: { flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 70 },
  attachBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: C.primarySoft,
    borderWidth: 0.5,
    borderColor: C.primaryBorder,
    alignItems: "center",
    justifyContent: "center",
  },
  inputBox: {
    flex: 1,
    backgroundColor: C.bg,
    borderWidth: 0.5,
    borderColor: C.border,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
    fontSize: 14,
    color: C.t1,
    maxHeight: 100,
  },
  sendBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: C.primary,
    alignItems: "center",
    justifyContent: "center",
  },
})
