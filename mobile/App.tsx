import { StatusBar } from 'expo-status-bar';
import { useMemo, useState } from 'react';
import { Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { ProfileScreen } from './src/features/profile/ProfileScreen';
import { ProgressionScreen } from './src/features/progression/ProgressionScreen';
import { TasksScreen } from './src/features/tasks/TasksScreen';

type TabKey = 'tasks' | 'progression' | 'profile';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabKey>('tasks');

  const content = useMemo(() => {
    if (activeTab === 'tasks') return <TasksScreen />;
    if (activeTab === 'progression') return <ProgressionScreen />;
    return <ProfileScreen />;
  }, [activeTab]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Real Life RPG (MVP)</Text>
      </View>
      <View style={styles.body}>{content}</View>
      <View style={styles.tabBar}>
        <TabButton label="Tasks" selected={activeTab === 'tasks'} onPress={() => setActiveTab('tasks')} />
        <TabButton
          label="Progress"
          selected={activeTab === 'progression'}
          onPress={() => setActiveTab('progression')}
        />
        <TabButton label="Profile" selected={activeTab === 'profile'} onPress={() => setActiveTab('profile')} />
      </View>
      <StatusBar style="light" />
    </SafeAreaView>
  );
}

type TabButtonProps = {
  label: string;
  selected: boolean;
  onPress: () => void;
};

function TabButton({ label, selected, onPress }: TabButtonProps) {
  return (
    <Pressable style={[styles.tabButton, selected && styles.tabButtonSelected]} onPress={onPress}>
      <Text style={[styles.tabText, selected && styles.tabTextSelected]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111827',
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 8,
  },
  title: {
    color: '#F9FAFB',
    fontSize: 22,
    fontWeight: '700',
  },
  body: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  tabBar: {
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: 16,
    paddingBottom: 16,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#1F2937',
    backgroundColor: '#0B1220',
  },
  tabButton: {
    flex: 1,
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: 'center',
    backgroundColor: '#1F2937',
  },
  tabButtonSelected: {
    backgroundColor: '#2563EB',
  },
  tabText: {
    color: '#E5E7EB',
    fontWeight: '600',
  },
  tabTextSelected: {
    color: '#FFFFFF',
  },
});
