import { View, Text, StyleSheet, FlatList, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useState, useEffect } from "react";

import Alarm from "./alarm";
import Stopwatch from "./stopwatch";

function HomeScreen() {
  const [timeNow, setTimeNow] = useState(new Date());
  const [activeTab, setActiveTab] = useState("world");

  const clocks = [
    { id: "1", city: "Ташкент", diff: 5 },
    { id: "2", city: "Адамстаун", diff: -8 },
    { id: "3", city: "Аддис-абеба", diff: 3 },
    { id: "4", city: "Aккра", diff: 0 },
    { id: "5", city: "Агуаскальентес", diff: -6 },
    { id: "6", city: "Абиджан", diff: 0 },
    { id: "7", city: "Лондон", diff: 0 },
    { id: "8", city: "Анкара", diff: 3 },
    { id: "9", city: "Адак", diff: -10 },
  ];

  useEffect(() => {
    const interval = setInterval(() => setTimeNow(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const getTimeForCity = (gmtDiff: number) => {
    const utc = timeNow.getTime() + timeNow.getTimezoneOffset() * 60000;
    const cityTime = new Date(utc + 3600000 * gmtDiff);
    const hours = cityTime.getHours().toString().padStart(2, "0");
    const minutes = cityTime.getMinutes().toString().padStart(2, "0");
    return `${hours}:${minutes}`;
  };

  const TabItem = ({ icon, label, active, onPress }: any) => (
    <TouchableOpacity style={styles.tabItem} onPress={onPress}>
      <Ionicons name={icon} size={22} color={active ? "#ff9f0a" : "#888"} />
      <Text style={[styles.tabText, active && { color: "#ff9f0a" }]}>
        {label}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
  
      <View style={styles.header}>
        <TouchableOpacity>
          <Text style={styles.edit}>Edit</Text>
        </TouchableOpacity>
        <TouchableOpacity>
          <Ionicons name="add" size={28} color="#ff9f0a" />
        </TouchableOpacity>
      </View>

      {activeTab === "world" && (
        <>
          <Text style={styles.title}>Мировые часы</Text>
          <FlatList
            data={clocks}
            keyExtractor={(item) => item.id}
            ItemSeparatorComponent={() => <View style={styles.separator} />}
            renderItem={({ item }) => (
              <View style={styles.row}>
                <View>
                  <Text style={styles.diff}>
                    GMT{item.diff >= 0 ? `+${item.diff}` : item.diff}
                  </Text>
                  <Text style={styles.city}>{item.city}</Text>
                </View>
                <Text style={styles.time}>
                  {getTimeForCity(item.diff)}
                </Text>
              </View>
            )}
          />
        </>
      )}

      {activeTab === "alarm" && <Alarm />}
      {activeTab === "stopwatch" && <Stopwatch />}

      {activeTab !== "world" &&
        activeTab !== "alarm" &&
        activeTab !== "stopwatch" && (
          <View style={styles.center}>
            <Text style={{ color: "#fff", fontSize: 26 }}>
              {activeTab.toUpperCase()}
            </Text>
          </View>
        )}


      <View style={styles.tabBar}>
        <TabItem
          icon="globe-outline"
          label="World Clock"
          active={activeTab === "world"}
          onPress={() => setActiveTab("world")}
        />
        <TabItem
          icon="alarm-outline"
          label="Alarm"
          active={activeTab === "alarm"}
          onPress={() => setActiveTab("alarm")}
        />
        <TabItem
          icon="timer-outline"
          label="Stopwatch"
          active={activeTab === "stopwatch"}
          onPress={() => setActiveTab("stopwatch")}
        />
     
      </View>
    </View>
  );
}

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },

  header: {
    paddingTop: 50,
    paddingHorizontal: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  edit: {
    color: "#ff9f0a",
    fontSize: 18,
  },

  title: {
    color: "#fff",
    fontSize: 34,
    fontWeight: "bold",
    paddingHorizontal: 20,
    marginVertical: 20,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 18,
    paddingHorizontal: 20,
  },
  city: {
    color: "#fff",
    fontSize: 20,
  },
  diff: {
    color: "#999",
    fontSize: 14,
    marginBottom: 4,
  },
  time: {
    color: "#fff",
    fontSize: 42,
    fontWeight: "300",
  },
  separator: {
    height: 1,
    backgroundColor: "#222",
    marginLeft: 20,
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  tabBar: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: "#222",
    paddingVertical: 10,
    marginBottom: 10,
  },
  tabItem: {
    alignItems: "center",
  },
  tabText: {
    color: "#888",
    fontSize: 12,
    marginTop: 3,
  },
});
