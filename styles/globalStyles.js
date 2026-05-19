import { StyleSheet } from 'react-native';

// 1. ประกาศตัวแปรสีหลักของแอป
export const colors = {
  primary: '#E50914',    // สีแดงหลัก
  background: '#141414', // สีดำพื้นหลัง
  surface: '#1F1F1F',    // สีเทาเข้มสำหรับกล่อง/การ์ด
  textMain: '#FFFFFF',   // สีตัวอักษรหลัก
  textSub: '#A3A3A3',    // สีตัวอักษรรอง
  accent: '#FF3D00'
};

// 2. ประกาศสไตล์ส่วนกลางที่แชร์ใช้ร่วมกันทุกหน้า
export const globalStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 16,
  },
  centerContainer: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  titleText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.textMain,
    marginBottom: 16,
  },
  subText: {
    fontSize: 14,
    color: colors.textSub,
    lineHeight: 20,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  }
});