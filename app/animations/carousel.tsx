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

// https://www.flaticon.com/packs/retro-wave
// inspiration: https://dribbble.com/shots/11164698-Onboarding-screens-animation
// https://twitter.com/mironcatalin/status/1321180191935373312

const bgs = ["#A5BBFF", "#DDBEFE", "#FF63ED", "#B98EFF"];
const DATA = [
  {
    key: "3571572",
    title: "Multi-lateral intermediate moratorium",
    description:
      "I'll back up the multi-byte XSS matrix, that should feed the SCSI application!",
    image: require("@/assets/carousel/camera.png"),
  },
  {
    key: "3571747",
    title: "Automated radical data-warehouse",
    description:
      "Use the optical SAS system, then you can navigate the auxiliary alarm!",
    image: require("@/assets/carousel/memphis-style.png"),
  },
  {
    key: "3571680",
    title: "Inverse attitude-oriented system engine",
    description:
      "The ADP array is down, compress the online sensor so we can input the HTTP panel!",
    image: require("@/assets/carousel/pager.png"),
  },
  {
    key: "3571603",
    title: "Monitored global data-warehouse",
    description: "We need to program the open-source IB interface!",
    image: require("@/assets/carousel/skateboard.png"),
  },
  {
    key: "3571603123",
    title: "Monitored global data-warehouse",
    description: "We need to program the open-source IB interface!",
    image: require("@/assets/carousel/wristwatch.png"),
  },
];

const Indicator = ({ scrollX }) => {
  return (
    <View style={{ position: "absolute", bottom: 100, flexDirection: "row" }}>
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
            style={{
              width: 10,
              height: 10,
              borderRadius: 5,
              // backgroundColor: "#333",
              backgroundColor: "#fff",
              opacity: opacity,
              margin: 8,
              transform: [{ scale }],
            }}
          />
        );
      })}
    </View>
  );
};

const Backdrop = ({ scrollX }) => {
  const bg = scrollX.interpolate({
    inputRange: bgs.map((_, i) => i * width),
    outputRange: bgs.map((bg) => bg),
  });

  return (
    <Animated.View style={[StyleSheet.absoluteFill, { backgroundColor: bg }]} />
  );
};

const Square = ({ scrollX }) => {
  const YOLO = Animated.modulo(
    Animated.divide(Animated.modulo(scrollX, width), new Animated.Value(width)),
    1
  );

  const rotate = YOLO.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: ["35deg", "0deg", "35deg"],
  });

  const translateX = YOLO.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [0, -height, 0],
  });

  return (
    <Animated.View
      style={{
        backgroundColor: "#fff",
        borderRadius: 86,
        width: height,
        height: height,
        position: "absolute",
        top: -height * 0.65,
        left: -height * 0.3,
        transform: [{ rotate: rotate }, { translateX }],
      }}
    />
  );
};

export default function App() {
  const scrollX = useRef(new Animated.Value(0)).current;

  return (
    <View style={styles.container}>
      <StatusBar hidden />
      <Backdrop scrollX={scrollX} />
      <Square scrollX={scrollX} />
      <Animated.FlatList
        scrollEventThrottle={32}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 100,
          // borderWidth: 5,
          // borderColor: "#14c1df",
        }}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { x: scrollX } } }], // mapping array
          { useNativeDriver: false } // config object
        )}
        data={DATA}
        keyExtractor={(item) => item.key}
        renderItem={({ item }) => {
          return (
            <View
              style={{
                // borderWidth: 5,
                // borderColor: "#124FFF",

                width: width,
                // justifyContent: "center",
                alignItems: "center",
                paddingHorizontal: 16,
              }}
            >
              <View
                style={{
                  // borderWidth: 5,
                  // borderColor: "#ecce21",
                  flex: 0.7,
                  justifyContent: "center",
                }}
              >
                {/* <Image#ffd812
                source={{ uri: item.image }}
                style={{
                  width: width / 2,
                  height: height / 2,
                  resizeMode: "contain",
                }}
              /> */}
                <Image
                  source={item.image}
                  style={{
                    width: width / 2,
                    height: height / 2,
                    resizeMode: "contain",

                    // borderWidth: 5,
                    // borderColor: "#12ff2a",
                  }}
                />
              </View>
              <View
                style={{
                  flex: 0.3,
                  //  borderWidth: 5, borderColor: "#c0125b"
                }}
              >
                <Text
                  style={{
                    color: "#fff",
                    fontWeight: "800",
                    fontSize: 22,
                    marginBottom: 10,
                  }}
                >
                  {item.title}
                </Text>
                <Text
                  style={{
                    color: "#fff",
                    fontWeight: "300",
                  }}
                >
                  {item.description}
                </Text>
              </View>
            </View>
          );
        }}
      />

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
});
