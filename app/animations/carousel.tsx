import * as React from "react";
import { useRef } from "react";
import {
  Animated,
  Dimensions,
  Image,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";

const { width, height } = Dimensions.get("screen");

// Цвета фона для каждого слайда
const bgs = ["#A5BBFF", "#DDBEFE", "#FF63ED", "#B98EFF"];

const DATA = [
  {
    key: "1",
    title: "Capture the Neon Glow",
    description:
      "Снимай моменты в ретро-стиле. Винтажная камера возвращает магию аналоговых снимков под неоновыми огнями.",
    image: require("@/assets/carousel/camera.png"),
  },
  {
    key: "2",
    title: "Memphis Vibes Forever",
    description:
      "Яркие паттерны, геометрия и безумные цвета 80-х. Погрузись в эпоху, где стиль правил миром.",
    image: require("@/assets/carousel/memphis-style.png"),
  },
  {
    key: "3",
    title: "Beep Me Anytime",
    description:
      "Старый добрый пейджер — мгновенные сообщения из прошлого. Ностальгия по эпохе, когда связь была простой и крутой.",
    image: require("@/assets/carousel/pager.png"),
  },
  {
    key: "4",
    title: "Ride the Retro Wave",
    description:
      "Катайся по улицам под synthwave. Скейтборд — символ свободы 80-х и бесконечных приключений.",
    image: require("@/assets/carousel/skateboard.png"),
  },
  {
    key: "5",
    title: "Timeless Neon Tick",
    description:
      "Часы, которые никогда не устареют. Следи за временем в стиле vaporwave — точность встречает ретро-шик.",
    image: require("@/assets/carousel/wristwatch.png"),
  },
];

/* Индикаторы внизу экрана */
const Indicator = ({ scrollX }: { scrollX: Animated.Value }) => {
  return (
    <View style={styles.indicatorContainer}>
      {DATA.map((_, i) => {
        const inputRange = [(i - 1) * width, i * width, (i + 1) * width];

        const scale = scrollX.interpolate({
          inputRange,
          outputRange: [0.8, 1.4, 0.8],
          extrapolate: "clamp",
        });

        const opacity = scrollX.interpolate({
          inputRange,
          outputRange: [0.6, 1, 0.6],
          extrapolate: "clamp",
        });

        return (
          <Animated.View
            key={`indicator-${i}`}
            style={[styles.indicatorDot, { opacity, transform: [{ scale }] }]}
          />
        );
      })}
    </View>
  );
};

/* Анимированный фон, меняющийся при скролле */
const Backdrop = ({ scrollX }: { scrollX: Animated.Value }) => {
  const backgroundColor = scrollX.interpolate({
    inputRange: bgs.map((_, i) => i * width),
    outputRange: bgs,
  });

  return (
    <Animated.View
      style={[StyleSheet.absoluteFillObject, { backgroundColor }]}
    />
  );
};

/* Большой белый квадрат, который вращается и сдвигается при скролле */
const Square = ({ scrollX }: { scrollX: Animated.Value }) => {
  /*
   * YOLO — это нормализованное значение прогресса внутри текущего слайда (0 → 1).
   *
   * 1. scrollX % width                 → остаток от деления на ширину экрана (0..width)
   * 2. Делим на width                  → получаем прогресс 0..1 внутри текущей страницы
   * 3. Animated.modulo(..., 1)         → гарантируем, что значение остаётся в диапазоне [0,1)
   *
   * Это нужно, чтобы анимация квадрата повторялась одинаково на каждом слайде.
   */
  const YOLO = Animated.modulo(
    Animated.divide(Animated.modulo(scrollX, width), new Animated.Value(width)),
    1
  );

  // Поворот квадрата: 35° → 0° → 35° по мере пролистывания страницы
  const rotate = YOLO.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: ["35deg", "0deg", "35deg"],
  });

  // Сдвиг по X: квадрат уезжает влево на -height в середине слайда
  const translateX = YOLO.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [0, -height, 0],
  });

  return (
    <Animated.View
      style={[
        styles.square,
        {
          transform: [{ rotate }, { translateX }],
        },
      ]}
    />
  );
};

export default function App() {
  const scrollX = useRef(new Animated.Value(0)).current;

  return (
    <View style={styles.container}>
      <StatusBar hidden />

      {/* Меняющийся фон */}
      <Backdrop scrollX={scrollX} />

      {/* Анимированный декоративный квадрат */}
      <Square scrollX={scrollX} />

      {/* Основной горизонтальный список */}
      <Animated.FlatList
        data={DATA}
        keyExtractor={(item) => item.key}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.flatListContent}
        scrollEventThrottle={32}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { x: scrollX } } }],
          { useNativeDriver: false } // color и не-трансформ свойства не поддерживают native driver
        )}
        renderItem={({ item }) => {
          return (
            <View style={styles.slide}>
              {/* Изображение */}
              <View style={styles.imageContainer}>
                <Image source={item.image} style={styles.image} />
              </View>

              {/* Текст */}
              <View style={styles.textContainer}>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.description}>{item.description}</Text>
              </View>
            </View>
          );
        }}
      />

      {/* Индикаторы страниц */}
      <Indicator scrollX={scrollX} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },

  flatListContent: {
    paddingBottom: 100,
  },

  slide: {
    width,
    alignItems: "center",
    paddingHorizontal: 16,

    // borderWidth: 5,
    // borderColor: "#12ff2a",
  },

  imageContainer: {
    flex: 0.7,
    justifyContent: "center",
  },

  image: {
    width: width / 2,
    height: height / 2,
    resizeMode: "contain",
  },

  textContainer: {
    flex: 0.3,
  },

  title: {
    color: "#fff",
    fontWeight: "800",
    fontSize: 22,
    marginBottom: 10,
  },

  description: {
    color: "#fff",
    fontWeight: "300",
  },

  indicatorContainer: {
    position: "absolute",
    bottom: 100,
    flexDirection: "row",
  },

  indicatorDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#fff",
    margin: 8,
  },

  square: {
    position: "absolute",
    top: -height * 0.65,
    left: -height * 0.3,
    width: height,
    height: height,
    borderRadius: 86,
    backgroundColor: "#fff",
  },
});
