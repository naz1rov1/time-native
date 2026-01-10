import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator } from "react-native";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "expo-router"; // navigatsiya uchun

interface TimeData {
  datetime: string;
  utc_offset: string;
}

const fetchTime = async (): Promise<TimeData> => {
  const res = await fetch("https://worldtimeapi.org/api/timezone/Asia/Tashkent");
  if (!res.ok) throw new Error("Time API error");
  return res.json();
};

const Alarm: React.FC = () => {
  const router = useRouter(); // navigatsiyani olish
  const { data, isLoading, error } = useQuery<TimeData>({
    queryKey: ["time"],
    queryFn: fetchTime,
    refetchInterval: 1000,
  });

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#ff9f0a" />
      </View>
    );
  }

  if (error || !data) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>Soatni olishda xato</Text>
      </View>
    );
  }

  const time = data.datetime.slice(11, 19); // HH:MM:SS

  return (
    <View style={styles.center}>
      <Text style={styles.title}>Toshkent vaqti</Text>

      {/* Bosilganda AlarmDetail-ga o'tadi */}
      <TouchableOpacity onPress={() => router.push("/AlarmDetail")}>
        <Text style={styles.time}>{time}</Text>
      </TouchableOpacity>

      <Text style={styles.text}>UTC: {data.utc_offset}</Text>
    </View>
  );
};

export default Alarm;

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#000" },
  title: { color: "#ff9f0a", fontSize: 26, marginBottom: 10 },
  time: { color: "#fff", fontSize: 48, fontWeight: "300" },
  text: { color: "#aaa", fontSize: 16, marginTop: 6 },
  error: { color: "red", fontSize: 18 },
});
