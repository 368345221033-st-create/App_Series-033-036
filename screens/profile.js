import React from 'react';

import {
  View,
  Text,
  Image,
  ScrollView,
} from 'react-native';

import styles from '../styles/Addstyle';

export default function App() {
  return (
    <ScrollView contentContainerStyle={styles.container}>

      {/* คนที่ 1 */}
      <View style={styles.card}>

        <Image
          source={{
            uri: 'https://cdn.jsdelivr.net/gh/368345221036-st-netizen/im/s05.png',
          }}
          style={styles.avatar}
        />

        <Text style={styles.name}>
          นางสาวระพีพันธ์ สุวรรณประเสริฐ
        </Text>

        <Text style={styles.role}>
          นักศึกษาปี 1
        </Text>

        <Text style={styles.bio}>
          ไม่เรียน ไม่มีงาน ไม่มีเงิน
        </Text>

      </View>

      {/* คนที่ 2 */}
      <View style={styles.card}>

        <Image
          source={{
            uri: 'https://cdn.jsdelivr.net/gh/368345221036-st-netizen/im/sa01.jpg',
          }}
          style={styles.avatar}
        />

        <Text style={styles.name}>
          นางสาววรรณวิสา สุขขาบูรณ์
        </Text>

        <Text style={styles.role}>
          นักศึกษาปี 2
        </Text>

        <Text style={styles.bio}>
          ชอบฟังเพลง และเขียนโปรแกรม
        </Text>

      </View>

    </ScrollView>
  );
}