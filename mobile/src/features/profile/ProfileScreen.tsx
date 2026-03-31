import { StyleSheet, Text, View } from 'react-native';
import { SectionCard } from '../../shared/components/SectionCard';

export function ProfileScreen() {
  return (
    <View style={styles.container}>
      <SectionCard title="Oyuncu Profili">
        <Text style={styles.text}>Sinif: Adventurer</Text>
        <Text style={styles.text}>Hedefler: Saglik, Kariyer, Ogrenme</Text>
      </SectionCard>
      <SectionCard title="MVP Sonrasi Plan">
        <Text style={styles.text}>- Arkadas ekleme</Text>
        <Text style={styles.text}>- Gorev paylasma</Text>
        <Text style={styles.text}>- Sosyal challenge sistemi</Text>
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
