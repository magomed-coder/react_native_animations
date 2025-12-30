import ParallaxScrollView from "@/components/parallax-scroll-view";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { StyleSheet, View } from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";

import { Image } from "expo-image";

export default function GesturesScreen() {
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);

  const pan = Gesture.Pan()
    .onChange((event) => {
      translateX.value = event.translationX;
      translateY.value = event.translationY;
    })
    .onEnd(() => {
      translateX.value = withSpring(0);
      translateY.value = withSpring(0);
    });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
    ],
  }));

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: "#E6F7E6", dark: "#2E7D32" }}
      headerImage={
        <Image
          source={require("@/assets/images/partial-react-logo.png")}
          style={styles.reactLogo}
        />
      }
    >
      <ThemedView style={styles.container}>
        <ThemedText type="title">
          Жесты (Gesture Handler + Reanimated)
        </ThemedText>

        <ThemedText style={styles.description}>
          Перетащи квадрат — он вернётся на место с анимацией пружины.
        </ThemedText>

        <View style={styles.gestureArea}>
          <GestureDetector gesture={pan}>
            <Animated.View style={[styles.draggableBox, animatedStyle]} />
          </GestureDetector>
        </View>

        <ThemedText style={styles.tip}>
          Установи: npm i react-native-gesture-handler react-native-reanimated
          {"\n"}
          Не забудь babel.config.js с плагином reanimated.
        </ThemedText>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  container: { gap: 16, padding: 16 },
  description: { fontSize: 16 },
  gestureArea: { flex: 1, justifyContent: "center", alignItems: "center" },
  draggableBox: {
    width: 100,
    height: 100,
    backgroundColor: "#4CAF50",
    borderRadius: 16,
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
