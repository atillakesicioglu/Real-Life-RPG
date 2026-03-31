import { StyleSheet, Text, View } from 'react-native';
import { SectionCard } from '../../shared/components/SectionCard';

export function TasksScreen() {
  return (
    <View style={styles.container}>
      <SectionCard title="Gunluk Gorevler">
        <Text style={styles.task}>[ ] 20 dk yuruyus - 25 XP</Text>
        <Text style={styles.task}>[ ] 15 dk okuma - 20 XP</Text>
        <Text style={styles.task}>[ ] 10 dk hedef plani - 15 XP</Text>
      </SectionCard>
      <Text style={styles.note}>Not: Gorev atama mantigi sonraki adimda Firebase ile baglanacak.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 12,
  },
  task: {
    color: '#E5E7EB',
    fontSize: 14,
  },
  note: {
    color: '#9CA3AF',
    fontSize: 12,
  },
});
