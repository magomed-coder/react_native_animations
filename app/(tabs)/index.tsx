import { Feather } from "@expo/vector-icons";
import { Link } from "expo-router";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function HomeScreen() {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      {/* Заголовок */}
      <View style={styles.header}>
        <View style={styles.logo}>
          <Feather name="cpu" size={32} color="#0066FF" />
        </View>
        <View style={styles.headerText}>
          <Text style={styles.title}>React Native</Text>
          <Text style={styles.subtitle}>Демонстрации возможностей</Text>
        </View>
      </View>

      {/* Главная карточка */}
      <View style={styles.heroCard}>
        <Feather name="zap" size={24} color="#0066FF" />
        <Text style={styles.heroTitle}>С чего начать?</Text>
        <Text style={styles.heroText}>
          Выберите компонент для изучения. Каждая демонстрация включает готовый
          код и пояснения.
        </Text>
      </View>

      {/* Сетка фич */}
      <View style={styles.featuresContainer}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Доступные демо</Text>
          <Text style={styles.sectionSubtitle}>
            {features.length} компонентов
          </Text>
        </View>

        <View style={styles.grid}>
          {features.map((feature, index) => (
            <Link href={feature.href as any} key={index} asChild>
              <TouchableOpacity style={styles.card}>
                <View style={styles.cardContent}>
                  {/* Иконка */}
                  <View
                    style={[
                      styles.iconContainer,
                      { borderColor: feature.color + "30" },
                    ]}
                  >
                    <View
                      style={[
                        styles.iconBackground,
                        { backgroundColor: feature.color + "15" },
                      ]}
                    >
                      <Feather
                        name={feature.icon as any}
                        size={20}
                        color={feature.color}
                      />
                    </View>
                  </View>

                  {/* Текст */}
                  <View style={styles.cardText}>
                    <Text style={styles.cardTitle}>{feature.title}</Text>
                    <Text style={styles.cardDescription} numberOfLines={2}>
                      {feature.description}
                    </Text>
                  </View>

                  {/* Индикатор */}
                  <View style={styles.cardIndicator}>
                    <Feather
                      name="arrow-right"
                      size={16}
                      color={feature.color}
                    />
                  </View>
                </View>

                {/* Акцентная линия */}
                <View
                  style={[
                    styles.cardAccent,
                    { backgroundColor: feature.color },
                  ]}
                />
              </TouchableOpacity>
            </Link>
          ))}
        </View>
      </View>

      {/* Справка */}
      <View style={styles.helpSection}>
        <View style={styles.helpHeader}>
          <Feather name="help-circle" size={20} color="#666" />
          <Text style={styles.helpTitle}>Как использовать?</Text>
        </View>

        <View style={styles.helpGrid}>
          <View style={styles.helpItem}>
            <View style={styles.helpNumber}>
              <Text style={styles.helpNumberText}>1</Text>
            </View>
            <Text style={styles.helpText}>
              Нажмите на карточку для перехода
            </Text>
          </View>

          <View style={styles.helpItem}>
            <View style={styles.helpNumber}>
              <Text style={styles.helpNumberText}>2</Text>
            </View>
            <Text style={styles.helpText}>Изучите код в файлах app/</Text>
          </View>

          <View style={styles.helpItem}>
            <View style={styles.helpNumber}>
              <Text style={styles.helpNumberText}>3</Text>
            </View>
            <Text style={styles.helpText}>Создайте свои компоненты</Text>
          </View>
        </View>
      </View>

      {/* Футер */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>React Native Demo</Text>
        <Text style={styles.footerSubtext}>
          v1.0 • Экспериментальный проект
        </Text>
      </View>
    </ScrollView>
  );
}

// Самописный компонент Text для единого стиля
// const Text = ({ style, children, numberOfLines }: any) => {
//   const baseStyle = {
//     fontFamily: Platform.OS === "ios" ? "System" : "Roboto",
//     color: "#000",
//   };

//   return (
//     <Text style={[baseStyle, style]} numberOfLines={numberOfLines}>
//       {children}
//     </Text>
//   );
// };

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
    marginBottom: 24,
  },
  logo: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: "#0066FF10",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  headerText: {
    flex: 1,
  },
  title: {
    fontSize: 32,
    fontWeight: "800",
    letterSpacing: -0.5,
    color: "#000",
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: "#666",
    fontWeight: "500",
  },
  heroCard: {
    marginHorizontal: 24,
    marginBottom: 32,
    padding: 24,
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#E9ECEF",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  heroTitle: {
    fontSize: 20,
    fontWeight: "700",
    marginTop: 16,
    marginBottom: 8,
    color: "#000",
  },
  heroText: {
    fontSize: 15,
    lineHeight: 22,
    color: "#666",
  },
  featuresContainer: {
    marginBottom: 32,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 24,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#000",
  },
  sectionSubtitle: {
    fontSize: 14,
    color: "#999",
    fontWeight: "600",
  },
  grid: {
    paddingHorizontal: 20,
  },
  card: {
    marginBottom: 12,
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#E9ECEF",
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 6,
    elevation: 1,
  },
  cardContent: {
    flexDirection: "row",
    alignItems: "center",
    padding: 20,
  },
  iconContainer: {
    marginRight: 16,
    borderWidth: 1,
    borderRadius: 12,
    borderColor: "#E9ECEF",
    padding: 4,
  },
  iconBackground: {
    width: 40,
    height: 40,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  cardText: {
    flex: 1,
    marginRight: 16,
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: "700",
    marginBottom: 4,
    color: "#000",
  },
  cardDescription: {
    fontSize: 14,
    lineHeight: 18,
    color: "#666",
  },
  cardIndicator: {
    opacity: 0.6,
  },
  cardAccent: {
    height: 3,
    width: "100%",
  },
  helpSection: {
    marginHorizontal: 24,
    marginBottom: 32,
    padding: 20,
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#E9ECEF",
  },
  helpHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  helpTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginLeft: 12,
    color: "#000",
  },
  helpGrid: {
    gap: 16,
  },
  helpItem: {
    flexDirection: "row",
    alignItems: "center",
  },
  helpNumber: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#0066FF10",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  helpNumberText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#0066FF",
  },
  helpText: {
    fontSize: 15,
    color: "#666",
    flex: 1,
  },
  footer: {
    alignItems: "center",
    paddingHorizontal: 24,
    paddingTop: 24,
    borderTopWidth: 1,
    borderTopColor: "#E9ECEF",
    marginTop: 8,
  },
  footerText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#666",
    marginBottom: 8,
  },
  footerSubtext: {
    fontSize: 13,
    color: "#999",
  },
});

const features = [
  {
    title: "Анимации",
    description: "Animated, Reanimated, Lottie",
    icon: "activity",
    href: "/animations",
    color: "#0066FF",
  },
  {
    title: "Жесты",
    description: "Pan, Swipe, Pinch, Tap",
    icon: "move",
    href: "/gestures",
    color: "#00C896",
  },
  {
    title: "Навигация",
    description: "Stack, Tabs, Drawer",
    icon: "navigation",
    href: "/navigation",
    color: "#FF6B35",
  },
  {
    title: "Камера",
    description: "VisionCamera, ImagePicker",
    icon: "camera",
    href: "/camera",
    color: "#9D4EDD",
  },
  {
    title: "Карты",
    description: "Maps, Markers, Geolocation",
    icon: "map",
    href: "/maps",
    color: "#FF4757",
  },
  {
    title: "Состояние",
    description: "Zustand, Redux, Context",
    icon: "database",
    href: "/state-management",
    color: "#00C2E0",
  },
  {
    title: "Формы",
    description: "Formik, React Hook Form",
    icon: "file-text",
    href: "/forms",
    color: "#FF9F1C",
  },
  {
    title: "Уведомления",
    description: "Push & Local Notifications",
    icon: "bell",
    href: "/notifications",
    color: "#FF4D8D",
  },
  {
    title: "Сетки",
    description: "Masonry, Grid, FlatGrid",
    icon: "grid",
    href: "/grids",
    color: "#1DD1A1",
  },
];
