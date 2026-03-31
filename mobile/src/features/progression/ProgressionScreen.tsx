import { StyleSheet, Text, View } from 'react-native';
import { SectionCard } from '../../shared/components/SectionCard';

export function ProgressionScreen() {
  return (
    <View style={styles.container}>
      <SectionCard title="Karakter Durumu">
        <Text style={styles.text}>Seviye: 3</Text>
        <Text style={styles.text}>Toplam XP: 220</Text>
        <Text style={styles.text}>Sonraki seviye icin gereken: 80 XP</Text>
      </SectionCard>
      <SectionCard title="Acik Gorev Havuzu">
        <Text style={styles.text}>- Dil calismasi (Yeni)</Text>
        <Text style={styles.text}>- Spor rutini (Yeni)</Text>
      </SectionCard>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 12,
  },
  text: {
    color: '#E5E7EB',
    fontSize: 14,
  },
});
