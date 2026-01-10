import React from "react";
import { View, Text, StyleSheet, ActivityIndicator, TouchableOpacity } from "react-native";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "expo-router";

interface TimeData {
  datetime: string;
  utc_offset: string;
  dst: boolean;
  timezone: string;
}

const fetchTime = async (): Promise<TimeData> => {
  const res = await fetch("https://worldtimeapi.org/api/timezone/Asia/Tashkent");
  if (!res.ok) throw new Error("Time API error");
  return res.json();
};

const AlarmDetail: React.FC = () => {
  const router = useRouter();

  const { data, isLoading, error } = useQuery<TimeData>({
    queryKey: ["time-detail"],
    queryFn: fetchTime,
    refetchInterval: 1000,
  });

  if (isLoading) return <ActivityIndicator size="large" color="#ff9f0a" style={{ flex: 1, justifyContent: "center" }} />;
  if (error || !data) return <Text style={styles.error}>Soatni olishda xato</Text>;

  const datetime = new Date(data.datetime);
  const time = datetime.toLocaleTimeString("en-GB");
  const date = datetime.toLocaleDateString("en-GB");
  const dayOfWeek = datetime.toLocaleDateString("en-US", { weekday: "long" });
  const ampm = datetime.getHours() >= 12 ? "PM" : "AM";

  return (
    <View style={styles.container}>
      {/* Tepada Home tugmasi */}
      <TouchableOpacity style={styles.homeButton} onPress={() => router.push("/")}>
        <Text style={styles.homeText}>🏠 Home</Text>
      </TouchableOpacity>

      <View style={styles.center}>
        <Text style={styles.title}>Toshkent vaqti</Text>
        <Text style={styles.time}>{time} {ampm}</Text>
        <Text style={styles.text}>Sana: {date}</Text>
        <Text style={styles.text}>Hafta kuni: {dayOfWeek}</Text>
        <Text style={styles.text}>UTC offset: {data.utc_offset}</Text>
        <Text style={styles.text}>DST: {data.dst ? "Ha" : "Yo'q"}</Text>
        <Text style={styles.text}>Timezone: {data.timezone}</Text>
      </View>
    </View>
  );
};

export default AlarmDetail;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000" },
  homeButton: {
    position: "absolute",
    top: 40,
    left: 20,
    padding: 8,
    zIndex: 10,
  },
  homeText: {
    color: "#ff9f0a",
    fontSize: 18,
    fontWeight: "bold",
  },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { color: "#ff9f0a", fontSize: 26, marginBottom: 10 },
  time: { color: "#fff", fontSize: 48, fontWeight: "300" },
  text: { color: "#aaa", fontSize: 16, marginTop: 4 },
  error: { color: "red", fontSize: 18, textAlign: "center", marginTop: 20 },
});
