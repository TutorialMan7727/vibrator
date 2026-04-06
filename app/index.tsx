import Slider from "@react-native-community/slider";
import { useState } from "react";
import {
  NativeModules,
  Pressable,
  StatusBar,
  StyleSheet,
  Switch,
  Text,
  useColorScheme,
  View,
} from "react-native";

const { CustomVibration } = NativeModules;

export default function App() {
  const [intensity, setIntensity] = useState(255);
  const [duration, setDuration] = useState(2500);
  const [infinite, setInfinite] = useState(true);

  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  const start = () => CustomVibration.vibrate(intensity, duration, infinite);

  const stop = () => CustomVibration.stop();

  return (
    <View
      style={[
        styles.container,
        isDark ? styles.darkBackground : styles.lightBackground,
      ]}
    >
      <StatusBar barStyle={isDark ? "light-content" : "dark-content"} />

      <Text style={[styles.title, isDark && styles.textLight]}>Vibrator</Text>

      <View style={styles.control}>
        <Text style={[styles.label, isDark && styles.textLight]}>
          Intensity: {intensity}
        </Text>
        <Slider
          minimumValue={1}
          maximumValue={255}
          step={1}
          value={intensity}
          onValueChange={setIntensity}
        />
      </View>

      {/* Duration */}
      <View style={styles.control}>
        <Text style={[styles.label, isDark && styles.textLight]}>
          Duration: {duration} ms
        </Text>
        <Slider
          minimumValue={50}
          maximumValue={30000}
          step={50}
          value={duration}
          onValueChange={setDuration}
          disabled={infinite}
        />
      </View>

      <View style={styles.row}>
        <Text style={[styles.label, isDark && styles.textLight]}>Infinite</Text>
        <Switch value={infinite} onValueChange={setInfinite} />
      </View>

      <View style={styles.buttonRow}>
        <Pressable
          onPress={start}
          style={({ pressed }) => [
            styles.button,
            styles.startButton,
            pressed && styles.buttonPressed,
          ]}
        >
          <Text style={styles.buttonText}>Start</Text>
        </Pressable>

        <Pressable
          onPress={stop}
          style={({ pressed }) => [
            styles.button,
            styles.stopButton,
            pressed && styles.buttonPressed,
          ]}
        >
          <Text style={styles.buttonText}>Stop</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: "center",
  },
  lightBackground: {
    backgroundColor: "#f9fafb",
  },
  darkBackground: {
    backgroundColor: "#1c1c1e",
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 30,
    textAlign: "center",
  },
  control: {
    marginBottom: 24,
  },
  label: {
    fontSize: 16,
    marginBottom: 8,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 30,
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  button: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 12,
    marginHorizontal: 5,
    alignItems: "center",
  },
  startButton: {
    backgroundColor: "#22c55e",
  },
  stopButton: {
    backgroundColor: "#ef4444",
  },
  buttonPressed: {
    opacity: 0.7,
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },
  textLight: {
    color: "#fff",
  },
});
