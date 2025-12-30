import ParallaxScrollView from "@/components/parallax-scroll-view";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Image } from "expo-image";
import { useRef } from "react";
import { Animated, Easing, Pressable, StyleSheet, View } from "react-native";

export default function AnimationsScreen() {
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
    <ParallaxScrollView
      headerBackgroundColor={{ light: "#D0E8FF", dark: "#1E3A8A" }}
      headerImage={
        <Image
          source={require("@/assets/images/partial-react-logo.png")}
          style={styles.reactLogo}
        />
      }
    >
      <ThemedView style={styles.container}>
        <ThemedText type="title">Анимации в React Native</ThemedText>

        <ThemedText style={styles.description}>
          Примеры с использованием Animated API (native driver).
        </ThemedText>

        <Pressable onPress={startAnimation} style={styles.button}>
          <ThemedText type="defaultSemiBold" style={styles.buttonText}>
            Запустить анимацию
          </ThemedText>
        </Pressable>

        <View style={styles.animationBox}>
          <Animated.View
            style={[
              styles.box,
              {
                opacity: fadeAnim,
                transform: [{ scale: scaleAnim }, { rotate: spin }],
              },
            ]}
          />
        </View>

        <ThemedText style={styles.tip}>
          Дальше можно добавить Reanimated 3 и Lottie для более сложных
          эффектов.
        </ThemedText>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  container: { gap: 16, padding: 16 },
  description: { fontSize: 16 },
  button: {
    backgroundColor: "#007AFF",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  buttonText: { color: "white", fontSize: 18 },
  animationBox: { alignItems: "center", marginVertical: 32 },
  box: {
    width: 120,
    height: 120,
    backgroundColor: "#FF6B6B",
    borderRadius: 20,
  },
  tip: { fontStyle: "italic", opacity: 0.8 },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: "absolute",
  },
});
