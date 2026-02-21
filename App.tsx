import React, { useMemo, useState } from 'react';
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { StatusBar as ExpoStatusBar } from 'expo-status-bar';

type TabKey = 'home' | 'checkin' | 'journal' | 'progress' | 'support';

export default function App() {
  const [tab, setTab] = useState<TabKey>('home');
  const [morningDone, setMorningDone] = useState(false);
  const [eveningDone, setEveningDone] = useState(false);
  const [journal, setJournal] = useState('');
  const [streakDays, setStreakDays] = useState(12);

  const nextAction = useMemo(() => {
    if (!morningDone) return 'Start morning intention';
    if (!eveningDone) return 'Close with evening pulse';
    return 'Write a quick gratitude note';
  }, [morningDone, eveningDone]);

  const completed = Number(morningDone) + Number(eveningDone);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" />
      <ExpoStatusBar style="light" />

      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Steps to Recovery</Text>
        <Text style={styles.subtitle}>One next right move at a time.</Text>

        {tab === 'home' && (
          <>
            <View style={styles.hero}>
              <Text style={styles.heroLabel}>Current streak</Text>
              <Text style={styles.heroDays}>{streakDays} days</Text>
              <Text style={styles.heroHint}>Today progress: {completed}/2 rituals complete</Text>
            </View>

            <Pressable
              style={styles.nextAction}
              onPress={() => setTab(!morningDone || !eveningDone ? 'checkin' : 'journal')}
            >
              <Text style={styles.nextActionLabel}>Next action</Text>
              <Text style={styles.nextActionTitle}>{nextAction}</Text>
            </Pressable>

            <View style={styles.row}>
              <Pressable style={[styles.card, styles.primary]} onPress={() => setTab('support')}>
                <Text style={styles.cardTitle}>Companion</Text>
                <Text style={styles.cardText}>Talk it through</Text>
              </Pressable>
              <Pressable style={[styles.card, styles.alert]} onPress={() => setTab('support')}>
                <Text style={styles.cardTitle}>Emergency</Text>
                <Text style={styles.cardText}>Get help now</Text>
              </Pressable>
            </View>
          </>
        )}

        {tab === 'checkin' && (
          <View style={styles.panel}>
            <Text style={styles.panelTitle}>Daily check-in</Text>
            <Pressable style={styles.button} onPress={() => setMorningDone((v) => !v)}>
              <Text style={styles.buttonText}>{morningDone ? '✓ Morning done' : 'Mark morning done'}</Text>
            </Pressable>
            <Pressable style={styles.button} onPress={() => setEveningDone((v) => !v)}>
              <Text style={styles.buttonText}>{eveningDone ? '✓ Evening done' : 'Mark evening done'}</Text>
            </Pressable>
            <Pressable
              style={[styles.button, { backgroundColor: '#1a6b4c' }]}
              onPress={() => {
                if (morningDone && eveningDone) setStreakDays((s) => s + 1);
              }}
            >
              <Text style={styles.buttonText}>Complete today</Text>
            </Pressable>
          </View>
        )}

        {tab === 'journal' && (
          <View style={styles.panel}>
            <Text style={styles.panelTitle}>Journal</Text>
            <TextInput
              style={styles.input}
              placeholder="Write what you are feeling right now..."
              placeholderTextColor="#86a2ac"
              multiline
              value={journal}
              onChangeText={setJournal}
            />
          </View>
        )}

        {tab === 'progress' && (
          <View style={styles.panel}>
            <Text style={styles.panelTitle}>Progress</Text>
            <Text style={styles.progressText}>Streak: {streakDays} days</Text>
            <Text style={styles.progressText}>Completed rituals today: {completed}/2</Text>
          </View>
        )}

        {tab === 'support' && (
          <View style={styles.panel}>
            <Text style={styles.panelTitle}>Support</Text>
            <Text style={styles.progressText}>Companion: available</Text>
            <Text style={styles.progressText}>Emergency contacts: configure in v2</Text>
          </View>
        )}
      </ScrollView>

      <View style={styles.tabbar}>
        <TabButton label="Home" active={tab === 'home'} onPress={() => setTab('home')} />
        <TabButton label="Check-in" active={tab === 'checkin'} onPress={() => setTab('checkin')} />
        <TabButton label="Journal" active={tab === 'journal'} onPress={() => setTab('journal')} />
        <TabButton label="Progress" active={tab === 'progress'} onPress={() => setTab('progress')} />
        <TabButton label="Support" active={tab === 'support'} onPress={() => setTab('support')} />
      </View>
    </SafeAreaView>
  );
}

function TabButton({ label, active, onPress }: { label: string; active: boolean; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} style={[styles.tab, active && styles.tabActive]}>
      <Text style={[styles.tabText, active && styles.tabTextActive]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#0b1b24' },
  container: { padding: 18, paddingBottom: 110, gap: 12 },
  title: { color: '#e8f6fb', fontSize: 30, fontWeight: '800' },
  subtitle: { color: '#a9c5cf', marginBottom: 8 },

  hero: { backgroundColor: '#12313f', borderRadius: 16, padding: 16 },
  heroLabel: { color: '#98b9c6', fontSize: 12, textTransform: 'uppercase', letterSpacing: 1 },
  heroDays: { color: '#ffffff', fontSize: 34, fontWeight: '800', marginTop: 6 },
  heroHint: { color: '#b8d4de', marginTop: 4 },

  nextAction: { backgroundColor: '#173f50', borderRadius: 14, padding: 14 },
  nextActionLabel: { color: '#9ac8d8', fontSize: 12, textTransform: 'uppercase', letterSpacing: 1 },
  nextActionTitle: { color: '#ffffff', fontSize: 18, fontWeight: '700', marginTop: 4 },

  row: { flexDirection: 'row', gap: 10 },
  card: { flex: 1, borderRadius: 14, padding: 14 },
  primary: { backgroundColor: '#2276b2' },
  alert: { backgroundColor: '#c13a4f' },
  cardTitle: { color: '#fff', fontWeight: '700', fontSize: 16 },
  cardText: { color: '#f0f6fa', marginTop: 4 },

  panel: { backgroundColor: '#12313f', borderRadius: 16, padding: 16, gap: 10 },
  panelTitle: { color: '#fff', fontSize: 22, fontWeight: '700' },
  button: { backgroundColor: '#1f5f7f', borderRadius: 12, padding: 12 },
  buttonText: { color: '#fff', textAlign: 'center', fontWeight: '600' },
  input: {
    minHeight: 150,
    backgroundColor: '#0e2733',
    borderColor: '#2e5668',
    borderWidth: 1,
    borderRadius: 12,
    color: '#e6f3f8',
    padding: 12,
    textAlignVertical: 'top',
  },
  progressText: { color: '#d5ebf3' },

  tabbar: {
    position: 'absolute',
    left: 10,
    right: 10,
    bottom: 16,
    flexDirection: 'row',
    backgroundColor: '#0e2733',
    borderRadius: 14,
    padding: 6,
    gap: 6,
  },
  tab: { flex: 1, paddingVertical: 10, borderRadius: 10 },
  tabActive: { backgroundColor: '#1e4c61' },
  tabText: { color: '#8eb0bc', textAlign: 'center', fontSize: 12 },
  tabTextActive: { color: '#e8f6fb', fontWeight: '700' },
});
