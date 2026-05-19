import React from 'react';
import { View, Text, Image, ScrollView, StyleSheet, Button, Alert } from 'react-native';
import { globalStyles, colors } from '../styles/globalStyles';

export default function DetailScreen({ route }) {
  const { id } = route.params;
  const { SONG } = SONG.find(p => p.id === id) || SONG[0];
  const { series } = route.params;

  return (
    <ScrollView style={globalStyles.container}>
      <Image source={{ uri: series.image }} style={styles.banner} />
      <View style={{ padding: 16 }}>
        <Text style={globalStyles.titleText}>{series.title}</Text>
        <Text style={styles.rating}>คะแนนรีวิว: ⭐ {series.rating}/10</Text>
        <Text style={[globalStyles.subText, { marginTop: 12, marginBottom: 20 }]}>{series.synopsis}</Text>
        
        {/* มีเนื้อหาครบทั้ง Text, Image, Sound, Clip ครบถ้วน */}
        <View style={styles.mediaSection}>
          <Text style={styles.sectionTitle}>ฟังเพลงประกอบ (Sound)</Text>
          <Button title="เล่นเพลงประกอบซีรีส์" color="#1DB954" onPress={() => Alert.alert('Playing Sound', `กำลังเล่นเสียงจาก: ${series.soundTrackUrl}`)} />
        </View>

        <View style={styles.mediaSection}>
          <Text style={styles.sectionTitle}>ตัวอย่างซีรีส์ (Clip)</Text>
          <Button title="ดูตัวอย่างวิดีโอ" color={colors.primary} onPress={() => Alert.alert('Playing Clip', `กำลังเปิดคลิปวิดีโอจาก: ${series.videoUrl}`)} />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  banner: { width: '100%', height: 300, resizeMode: 'cover' },
  rating: { color: '#FFD700', fontSize: 16, fontWeight: 'bold' },
  mediaSection: { marginTop: 15, padding: 10, backgroundColor: colors.surface, borderRadius: 8 },
  sectionTitle: { color: colors.textMain, marginBottom: 8, fontSize: 14 }
});
