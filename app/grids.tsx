import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  Dimensions,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";

const { width } = Dimensions.get("window");

const initialData = Array.from({ length: 20 }, (_, i) => ({
  id: i.toString(),
  color: `hsl(${Math.random() * 360}, 70%, 60%)`,
  number: i + 1,
  isFavorite: false,
}));

const COLUMNS = 3;
const ITEM_MARGIN = 4;
const itemWidth = (width - 40 - (COLUMNS - 1) * ITEM_MARGIN) / COLUMNS;

export default function GridsDemo() {
  const [data, setData] = useState(initialData);
  const [layoutType, setLayoutType] = useState<"grid" | "masonry">("grid");

  const toggleFavorite = (id: string) => {
    setData((prevData) =>
      prevData.map((item) =>
        item.id === id ? { ...item, isFavorite: !item.isFavorite } : item
      )
    );
  };

  const shuffleColors = () => {
    setData((prevData) =>
      prevData.map((item) => ({
        ...item,
        color: `hsl(${Math.random() * 360}, 70%, 60%)`,
      }))
    );
  };

  const getItemHeight = (index: number) => {
    if (layoutType === "masonry") {
      // Для masonry создаем разную высоту
      const heights = [80, 100, 120, 140];
      return heights[index % heights.length];
    }
    return itemWidth; // Для обычной сетки квадратные элементы
  };

  const renderItem = ({
    item,
    index,
  }: {
    item: (typeof initialData)[0];
    index: number;
  }) => (
    <TouchableOpacity
      onPress={() => toggleFavorite(item.id)}
      onLongPress={shuffleColors}
      activeOpacity={0.7}
    >
      <View
        style={[
          styles.gridItem,
          {
            backgroundColor: item.color,
            width: itemWidth,
            height: getItemHeight(index),
          },
        ]}
      >
        <ThemedText style={styles.gridText}>{item.number}</ThemedText>
        <Ionicons
          name={item.isFavorite ? "heart" : "heart-outline"}
          size={20}
          color={item.isFavorite ? "#FF4757" : "rgba(255,255,255,0.8)"}
          style={styles.favoriteIcon}
        />
      </View>
    </TouchableOpacity>
  );

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.title}>
        Демо сеток
      </ThemedText>

      <View style={styles.header}>
        <ThemedText type="subtitle" style={styles.subtitle}>
          {layoutType === "grid" ? "Обычная сетка" : "Masonry сетка"}
        </ThemedText>

        <View style={styles.buttonsContainer}>
          <TouchableOpacity
            style={[
              styles.button,
              layoutType === "grid" && styles.activeButton,
            ]}
            onPress={() => setLayoutType("grid")}
          >
            <Ionicons
              name="grid"
              size={20}
              color={layoutType === "grid" ? "#FFFFFF" : "#64748B"}
            />
            <ThemedText
              style={[
                styles.buttonText,
                layoutType === "grid" && styles.activeButtonText,
              ]}
            >
              Grid
            </ThemedText>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.button,
              layoutType === "masonry" && styles.activeButton,
            ]}
            onPress={() => setLayoutType("masonry")}
          >
            <Ionicons
              name="list"
              size={20}
              color={layoutType === "masonry" ? "#FFFFFF" : "#64748B"}
            />
            <ThemedText
              style={[
                styles.buttonText,
                layoutType === "masonry" && styles.activeButtonText,
              ]}
            >
              Masonry
            </ThemedText>
          </TouchableOpacity>
        </View>
      </View>

      <ThemedText style={styles.instructions}>
        Нажмите на элемент, чтобы добавить в избранное ♥{"\n"}
        Долгое нажатие перемешивает цвета
      </ThemedText>

      <FlatList
        data={data}
        numColumns={COLUMNS}
        key={layoutType} // Меняем ключ при смене типа для перерисовки
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.grid}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
      />

      <View style={styles.stats}>
        <View style={styles.statItem}>
          <Ionicons name="cube-outline" size={24} color="#667EEA" />
          <ThemedText style={styles.statText}>
            {data.length} элементов
          </ThemedText>
        </View>
        <View style={styles.statItem}>
          <Ionicons name="heart" size={24} color="#FF4757" />
          <ThemedText style={styles.statText}>
            {data.filter((item) => item.isFavorite).length} избранных
          </ThemedText>
        </View>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    marginBottom: 20,
    textAlign: "center",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  subtitle: {
    fontSize: 18,
  },
  buttonsContainer: {
    flexDirection: "row",
    gap: 8,
  },
  button: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: "rgba(100, 116, 139, 0.1)",
  },
  activeButton: {
    backgroundColor: "#667EEA",
  },
  buttonText: {
    fontSize: 14,
    color: "#64748B",
  },
  activeButtonText: {
    color: "#FFFFFF",
  },
  instructions: {
    textAlign: "center",
    color: "#64748B",
    marginBottom: 20,
    lineHeight: 20,
  },
  grid: {
    paddingBottom: 20,
  },
  gridItem: {
    margin: ITEM_MARGIN,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    position: "relative",
  },
  gridText: {
    fontSize: 24,
    color: "white",
    fontWeight: "bold",
  },
  favoriteIcon: {
    position: "absolute",
    top: 8,
    right: 8,
  },
  stats: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 20,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: "rgba(100, 116, 139, 0.2)",
  },
  statItem: {
    alignItems: "center",
    gap: 8,
  },
  statText: {
    fontSize: 14,
    color: "#64748B",
  },
});
