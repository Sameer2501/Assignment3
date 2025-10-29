import {
  StyleSheet,
  Text,
  View,
  Image,
  Pressable,
  TouchableOpacity,
} from "react-native";
import { FlatList } from "react-native-gesture-handler";
import { useState } from "react";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import Ionicons from "@expo/vector-icons/Ionicons";

const Home = ({ navigation }) => {
  const [selectedDate, setSelectedDate] = React.useState(20);

  const days = [
    { day: "Sun", date: 22 },
    { day: "Mon", date: 23 },
    { day: "Tue", date: 24 },
    { day: "Wed", date: 25 },
    { day: "Thu", date: 26 },
    { day: "Fri", date: 27 },
    { day: "Sat", date: 28 },
  ];
  return (
    <SafeAreaView>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          padding: 15,
        }}
      >
        <Pressable onPress={() => navigation.navigate("Profile")}>
          <View>
            <FontAwesome name="user-circle-o" size={30} color="black" />
          </View>
        </Pressable>

        <View style={{ fontSize: 20, fontWeight: "bold" }}>Hello,Sameer</View>
        <View>
          <Ionicons name="search" size={30} color="black" />
        </View>
      </View>
      <View>
        <Image
          source={{
            uri: "https://img.freepik.com/free-vector/gradient-creative-gamification-illustration_52683-79884.jpg",
          }}
          style={{
            height: 200,
            width: "95%",
            borderRadius: 10,
            marginHorizontal: "auto",
            marginTop: 20,
          }}
        />
      </View>
      <View>
        <FlatList
          data={days}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item.date.toString()}
          contentContainerStyle={styles.listContainer}
          renderItem={({ item }) => {
            const isSelected = item.date === selectedDate;
            return (
              <TouchableOpacity
                style={[
                  styles.dateContainer,
                  isSelected && styles.selectedDateContainer,
                ]}
                onPress={() => setSelectedDate(item.date)}
              >
                <Text
                  style={[styles.dayText, isSelected && styles.selectedDayText]}
                >
                  {item.day}
                </Text>
                <Text
                  style={[
                    styles.dateText,
                    isSelected && styles.selectedDateText,
                  ]}
                >
                  {item.date}
                </Text>
              </TouchableOpacity>
            );
          }}
        />
      </View>
      <View>
        <Text style={{ fontSize: 26, fontWeight: "bold", margin: 15 }}>
          Your Plan
        </Text>
      </View>
      {/* //grid section */}
       <View style={styles.container}>
      {/* First Row - Two Cards */}
      <View style={styles.row}>
        {/* Yoga Group Card */}
        <View style={[styles.card, styles.orangeCard]}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>Medium</Text>
          </View>

          <Text style={styles.title}>Yoga Group</Text>

          <Text style={styles.detail}>25 Nov.</Text>
          <Text style={styles.detail}>14:00–15:00</Text>
          <Text style={styles.detail}>A5 room</Text>

          <View style={styles.trainerContainer}>
            <Image
              source={{ uri: "https://i.pravatar.cc/100?img=5" }}
              style={styles.trainerImage}
            />
            <View>
              <Text style={styles.trainerLabel}>Trainer</Text>
              <Text style={styles.trainerName}>Tiffany Way</Text>
            </View>
          </View>
        </View>

        {/* Balance Card */}
        <View style={[styles.card, styles.blueCard]}>
          <View style={styles.badgeLight}>
            <Text style={styles.badgeTextLight}>Light</Text>
          </View>

          <Text style={styles.title}>Balance</Text>

          <Text style={styles.detail}>28 Nov.</Text>
          <Text style={styles.detail}>18:00–19:30</Text>
          <Text style={styles.detail}>A2 room</Text>

          <Image
            source={{
              uri: "https://cdn-icons-png.flaticon.com/512/706/706164.png",
            }}
            style={styles.objectImage}
          />
        </View>
      </View>

      {/* Social Media Row */}
      <View style={styles.socialRow}>
        <TouchableOpacity style={styles.socialBtn}>
          <Ionicons name="logo-instagram" size={22} color="#fff" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.socialBtn}>
          <Ionicons name="logo-youtube" size={22} color="#fff" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.socialBtn}>
          <Ionicons name="logo-twitter" size={22} color="#fff" />
        </TouchableOpacity>
      </View>
    </View>
    </SafeAreaView>
  );
};

export default Home;

const styles = StyleSheet.create({
  listContainer: {
    justifyContent: "space-between",
    paddingHorizontal: 10,
    marginTop: 15,
  },
  dateContainer: {
    alignItems: "center",
    marginHorizontal: 6,
    backgroundColor: "#F3F3F3",
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 30,
  },
  selectedDateContainer: {
    backgroundColor: "#000",
    height: 70,
  },
  dayText: {
    color: "#777",
    fontWeight: "600",
  },
  dateText: {
    color: "#000",
    fontSize: 16,
    fontWeight: "700",
  },
  selectedDayText: {
    color: "#fff",
  },
  selectedDateText: {
    color: "#fff",
  },
    container: {
    backgroundColor: "#f3f3f3",
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
    paddingTop: 60,
  },
  row: {
    flexDirection: "row",
    justifyContent: "center",
  },
  card: {
    width: 170,
    height: 230,
    borderRadius: 24,
    padding: 18,
    marginHorizontal: 10,
    justifyContent: "space-between",
  },
  orangeCard: {
    backgroundColor: "#FBC56B",
  },
  blueCard: {
    backgroundColor: "#BFD5F8",
  },
  badge: {
    backgroundColor: "#E6AD4C",
    alignSelf: "flex-start",
    borderRadius: 14,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  badgeText: {
    fontSize: 12,
    color: "#fff",
    fontWeight: "500",
  },
  badgeLight: {
    backgroundColor: "#AFC7ED",
    alignSelf: "flex-start",
    borderRadius: 14,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  badgeTextLight: {
    fontSize: 12,
    color: "#fff",
    fontWeight: "500",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#222",
  },
  detail: {
    fontSize: 14,
    color: "#333",
  },
  trainerContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
  },
  trainerImage: {
    width: 34,
    height: 34,
    borderRadius: 17,
    marginRight: 8,
  },
  trainerLabel: {
    fontSize: 12,
    color: "#333",
  },
  trainerName: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#333",
  },
  objectImage: {
    width: 60,
    height: 60,
    alignSelf: "flex-end",
    marginTop: 8,
  },
  socialRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 20,
    backgroundColor: "#F5D0F7",
    width: 180,
    borderRadius: 20,
    paddingVertical: 10,
  },
  socialBtn: {
    backgroundColor: "#C471ED",
    marginHorizontal: 6,
    borderRadius: 50,
    padding: 8,
  },
});
