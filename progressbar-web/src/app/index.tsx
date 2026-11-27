import { useState } from "react";
import { View, Button, StyleSheet, TextInput } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  useAnimatedProps,
  withTiming,
  interpolateColor,
} from "react-native-reanimated";

const AnimatedTextInput = Animated.createAnimatedComponent(TextInput);

export default function App() {
  const [targetPercent, setTargetPercent] = useState(0);
  const progress = useSharedValue(0);

  const handlePress = () => {
    const nextValue = targetPercent >= 100 ? 0 : targetPercent + 25;
    setTargetPercent(nextValue);
    progress.value = withTiming(nextValue, { duration: 1200 });
  };

  const animatedStyle = useAnimatedStyle(() => {
    const backgroundColor = interpolateColor(
      progress.value,
      [0, 25, 50, 75, 100],
      ["#ffffff", "#408459", "#5ec4ed", "#f3c43b", "#c3474c"]
    );

    return {
      width: `${progress.value}%`,
      backgroundColor,
    };
  });

  const animatedTextProps = useAnimatedProps(() => {
    const value = Math.round(progress.value);
    return {
      text: value > 0 ? `${value}%` : "",
      defaultValue: value > 0 ? `${value}%` : "",
    };
  });

  return (
    <View style={styles.container}>
      <View style={styles.track}>
        <Animated.View style={[styles.fill, animatedStyle]}>
          {targetPercent > 0 && (
            <AnimatedTextInput
              underlineColorAndroid="transparent"
              editable={false}
              animatedProps={animatedTextProps}
              style={styles.text}
            />
          )}
        </Animated.View>
      </View>
      <Button title="Next" onPress={handlePress} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    gap: 20,
  },
  track: {
    width: "100%",
    height: 28,
    backgroundColor: "#e5e7eb",
    borderRadius: 14,
    overflow: "hidden",
  },
  fill: {
    height: "100%",
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    fontSize: 12,
    fontWeight: "bold",
    padding: 0,
    margin: 0,
    textAlign: "center",
  },
});