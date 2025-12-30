// app/animations/index.tsx

import { Feather } from "@expo/vector-icons";
import { Link } from "expo-router";
import { useRef } from "react";
import {
  Animated,
  Easing, // ← Правильный импорт Text из react-native
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function AnimationsScreen() {
  // Анимация для демо-блока
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;
  const spinAnim = useRef(new Animated.Value(0)).current;

  const startAnimation = () => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 4,
        useNativeDriver: true,
      }),
      Animated.timing(spinAnim, {
        toValue: 1,
        duration: 2000,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    ]).start(() => {
      // Сброс для повторного нажатия
      fadeAnim.setValue(0);
      scaleAnim.setValue(0.8);
      spinAnim.setValue(0);
    });
  };

  const spin = spinAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      {/* Заголовок */}
      <View style={styles.header}>
        <View style={styles.logo}>
          <Feather name="zap" size={32} color="#0066FF" />
        </View>
        <View style={styles.headerText}>
          <Text style={styles.title}>Анимации</Text>
          <Text style={styles.subtitle}>React Native Animation Demo</Text>
        </View>
      </View>

      {/* Библиотеки */}
      <View style={styles.librariesSection}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Основные библиотеки</Text>
        </View>

        <View style={styles.librariesGrid}>
          <View style={styles.libraryCard}>
            <View
              style={[styles.libraryIcon, { backgroundColor: "#0066FF10" }]}
            >
              <Feather name="activity" size={24} color="#0066FF" />
            </View>
            <Text style={styles.libraryTitle}>Animated API</Text>
            <Text style={styles.libraryDescription}>
              Нативная библиотека React Native
            </Text>
          </View>
          <View style={styles.libraryCard}>
            <View
              style={[styles.libraryIcon, { backgroundColor: "#00C89610" }]}
            >
              <Feather name="refresh-cw" size={24} color="#00C896" />
            </View>
            <Text style={styles.libraryTitle}>Reanimated</Text>
            <Text style={styles.libraryDescription}>
              Высокопроизводительные анимации
            </Text>
          </View>
          <View style={styles.libraryCard}>
            <View
              style={[styles.libraryIcon, { backgroundColor: "#FF6B3510" }]}
            >
              <Feather name="film" size={24} color="#FF6B35" />
            </View>
            <Text style={styles.libraryTitle}>Lottie</Text>
            <Text style={styles.libraryDescription}>
              Векторные анимации из After Effects
            </Text>
          </View>
        </View>
      </View>

      {/* Компоненты анимаций */}
      <View style={styles.componentsSection}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Компоненты анимаций</Text>
          <Text style={styles.sectionSubtitle}>
            {animationComponents.length} вариантов
          </Text>
        </View>
        <View style={styles.componentsGrid}>
          {animationComponents.map((component, index) => (
            <Link href={component.href as any} key={index} asChild>
              <TouchableOpacity style={styles.componentCard}>
                <View style={styles.componentContent}>
                  <View
                    style={[
                      styles.componentIcon,
                      { borderColor: component.color + "30" },
                    ]}
                  >
                    <View
                      style={[
                        styles.componentIconBg,
                        { backgroundColor: component.color + "15" },
                      ]}
                    >
                      <Feather
                        name={component.icon as any}
                        size={20}
                        color={component.color}
                      />
                    </View>
                  </View>
                  <View style={styles.componentText}>
                    <Text style={styles.componentTitle}>{component.title}</Text>
                    <Text style={styles.componentDescription} numberOfLines={2}>
                      {component.description}
                    </Text>
                  </View>
                  <Feather
                    name="arrow-right"
                    size={16}
                    color={component.color}
                    style={styles.componentArrow}
                  />
                </View>
              </TouchableOpacity>
            </Link>
          ))}
        </View>
      </View>

      {/* Футер */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>Анимации React Native</Text>
        <Text style={styles.footerSubtext}>
          Демонстрация возможностей платформы
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9FA",
  },
  contentContainer: {
    paddingTop: 60,
    paddingBottom: 40,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  logo: {
    width: 64,
    height: 64,
    borderRadius: 18,
    backgroundColor: "#0066FF10",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 20,
  },
  headerText: {
    flex: 1,
  },
  title: {
    fontSize: 36,
    fontWeight: "800",
    letterSpacing: -0.5,
    color: "#000",
    marginBottom: 6,
    fontFamily: Platform.OS === "ios" ? "System" : "Roboto",
  },
  subtitle: {
    fontSize: 16,
    color: "#666",
    fontWeight: "500",
    fontFamily: Platform.OS === "ios" ? "System" : "Roboto",
  },
  demoSection: {
    marginHorizontal: 24,
    marginBottom: 40,
    padding: 24,
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "#E9ECEF",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 3,
  },
  demoTitle: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 8,
    color: "#000",
    fontFamily: Platform.OS === "ios" ? "System" : "Roboto",
  },
  demoDescription: {
    fontSize: 15,
    lineHeight: 22,
    color: "#666",
    marginBottom: 24,
    fontFamily: Platform.OS === "ios" ? "System" : "Roboto",
  },
  demoButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    backgroundColor: "#0066FF",
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 14,
    marginBottom: 32,
  },
  demoButtonText: {
    fontSize: 17,
    fontWeight: "600",
    color: "#FFFFFF",
    fontFamily: Platform.OS === "ios" ? "System" : "Roboto",
  },
  animationContainer: {
    alignItems: "center",
    justifyContent: "center",
    height: 180,
    marginBottom: 24,
  },
  animatedBox: {
    width: 120,
    height: 120,
    backgroundColor: "#0066FF",
    borderRadius: 24,
    shadowColor: "#0066FF",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  demoHint: {
    fontSize: 13,
    textAlign: "center",
    color: "#999",
    fontStyle: "italic",
    lineHeight: 18,
    fontFamily: Platform.OS === "ios" ? "System" : "Roboto",
  },
  librariesSection: { marginBottom: 40 },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 24,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#000",
    fontFamily: Platform.OS === "ios" ? "System" : "Roboto",
  },
  sectionSubtitle: {
    fontSize: 14,
    color: "#999",
    fontWeight: "600",
    fontFamily: Platform.OS === "ios" ? "System" : "Roboto",
  },
  librariesGrid: {
    paddingHorizontal: 20,
    gap: 6,
  },
  libraryCard: {
    flex: 1,
    alignItems: "center",
    padding: 10,
    backgroundColor: "#FFFFFF",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#E9ECEF",
  },
  libraryIcon: {
    width: 56,
    height: 56,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },
  libraryTitle: {
    fontSize: 17,
    fontWeight: "700",
    marginBottom: 8,
    color: "#000",
    textAlign: "center",
    fontFamily: Platform.OS === "ios" ? "System" : "Roboto",
  },
  libraryDescription: {
    fontSize: 13,
    lineHeight: 18,
    color: "#666",
    textAlign: "center",
    fontFamily: Platform.OS === "ios" ? "System" : "Roboto",
  },
  componentsSection: { marginBottom: 32 },
  componentsGrid: { paddingHorizontal: 20 },
  componentCard: {
    marginBottom: 12,
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#E9ECEF",
    overflow: "hidden",
  },
  componentContent: {
    flexDirection: "row",
    alignItems: "center",
    padding: 20,
  },
  componentIcon: {
    marginRight: 16,
    borderWidth: 1,
    borderRadius: 14,
    borderColor: "#E9ECEF",
    padding: 4,
  },
  componentIconBg: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  componentText: { flex: 1, marginRight: 16 },
  componentTitle: {
    fontSize: 17,
    fontWeight: "700",
    marginBottom: 6,
    color: "#000",
    fontFamily: Platform.OS === "ios" ? "System" : "Roboto",
  },
  componentDescription: {
    fontSize: 14,
    lineHeight: 18,
    color: "#666",
    fontFamily: Platform.OS === "ios" ? "System" : "Roboto",
  },
  componentArrow: { opacity: 0.6 },
  footer: {
    alignItems: "center",
    paddingHorizontal: 24,
    paddingTop: 32,
    borderTopWidth: 1,
    borderTopColor: "#E9ECEF",
    marginTop: 8,
  },
  footerText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#666",
    marginBottom: 8,
    fontFamily: Platform.OS === "ios" ? "System" : "Roboto",
  },
  footerSubtext: {
    fontSize: 13,
    color: "#999",
    fontFamily: Platform.OS === "ios" ? "System" : "Roboto",
  },
});

const animationComponents = [
  {
    title: "Advanced Carousel",
    description:
      "Advanced FlatList Carousel Animation in React Native using Animated.API",
    icon: "activity",
    href: "/animations/carousel",
    color: "#0066FF",
  },
  // {
  //   title: "Reanimated",
  //   description: "useAnimatedStyle, withTiming, withSpring",
  //   icon: "refresh-cw",
  //   href: "/animations/reanimated",
  //   color: "#00C896",
  // },
  // {
  //   title: "Lottie",
  //   description: "Анимации из After Effects, JSON-файлы",
  //   icon: "film",
  //   href: "/animations/lottie",
  //   color: "#FF6B35",
  // },
  // {
  //   title: "SVG анимации",
  //   description: "Анимация SVG элементов, морфинг",
  //   icon: "hexagon",
  //   href: "/animations/svg",
  //   color: "#9D4EDD",
  // },
  // {
  //   title: "Layout анимации",
  //   description: "LayoutAnimation, анимации макета",
  //   icon: "layout",
  //   href: "/animations/layout",
  //   color: "#FF4757",
  // },
  // {
  //   title: "Сложные жесты",
  //   description: "Анимации с PanResponder, GestureHandler",
  //   icon: "move",
  //   href: "/animations/gestures",
  //   color: "#00C2E0",
  // },
  // {
  //   title: "Физика",
  //   description: "Физические симуляции, трение, упругость",
  //   icon: "wind",
  //   href: "/animations/physics",
  //   color: "#FF9F1C",
  // },
  // {
  //   title: "Морфинг",
  //   description: "Плавное преобразование форм",
  //   icon: "sliders",
  //   href: "/animations/morphing",
  //   color: "#FF4D8D",
  // },
  // {
  //   title: "Сцены и сцены",
  //   description: "Сложные последовательности анимаций",
  //   icon: "layers",
  //   href: "/animations/sequences",
  //   color: "#1DD1A1",
  // },
  // {
  //   title: "Текстовые анимации",
  //   description: "Анимация текста, типографика",
  //   icon: "type",
  //   href: "/animations/text",
  //   color: "#6366F1",
  // },
  // {
  //   title: "Панорамы и 3D",
  //   description: "3D трансформации, перспектива",
  //   icon: "box",
  //   href: "/animations/3d",
  //   color: "#F59E0B",
  // },
  // {
  //   title: "Патиклы",
  //   description: "Частицы, системы частиц, эффекты",
  //   icon: "star",
  //   href: "/animations/particles",
  //   color: "#EC4899",
  // },
];
