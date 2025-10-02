import React, { useState, useEffect } from "react";
import { View, Text, FlatList, Button, StyleSheet } from "react-native";

import players from "../../assets/data/players.json";
import events from "../../assets/data/events.json";

export default function LeaderboardScreen() {
  const [leaderboard, setLeaderboard] = useState<any[]>([]);
  const [showTop, setShowTop] = useState(false);

  // MVP scoring rules
  const pointsMap: Record<string, number> = {
    TAKE_WICKET: 20,
    "50_RUNS_MILESTONE": 15,
    HIT_SIX: 2,
    HIT_FOUR: 1,
  };

  useEffect(() => {
    calculateScores();
  }, []);

  const calculateScores = () => {
    const scores: Record<number, number> = {};

    // Add up scores from events
    events.forEach((event) => {
      const { playerId, action } = event;
      if (!scores[playerId]) scores[playerId] = 0;
      scores[playerId] += pointsMap[action] || 0;
    });

    // Merge with players
    const leaderboardData = players.map((player) => ({
      id: player.id,
      name: player.name,
      score: scores[player.id] || 0,
    }));

    // Sort highest first
    leaderboardData.sort((a, b) => b.score - a.score);
    setLeaderboard(leaderboardData);
  };

  // Filter top performers if toggle is active
  const filteredData = showTop
    ? leaderboard.filter((p) => p.score >= 20)
    : leaderboard;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🏏Player Leaderboard</Text>
      <Button
        title={showTop ? "Show All Players" : "Toggle Top Performers"}
        onPress={() => setShowTop(!showTop)}
      />

      <FlatList
        data={filteredData}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item, index }) => (
          <View style={styles.item}>
            <Text style={styles.rank}>{index + 1}.</Text>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.score}>{item.score} pts</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 40,
    backgroundColor: "#f9f9f9",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 15,
    textAlign: "center",
  },
  item: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 12,
    backgroundColor: "#fff",
    marginBottom: 8,
    borderRadius: 8,
    elevation: 2, // Android shadow
    shadowColor: "#000", // iOS shadow
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
  },
  rank: { fontSize: 18, fontWeight: "bold" },
  name: { fontSize: 18, flex: 1, marginLeft: 10 },
  score: { fontSize: 18, fontWeight: "600", color: "#007BFF" },
});
