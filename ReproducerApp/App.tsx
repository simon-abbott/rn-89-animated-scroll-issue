/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { useCallback, useRef } from 'react';
import {
  Animated,
  Button,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent />
    </SafeAreaProvider>
  );
}

function AppContent() {
  const safeAreaInsets = useSafeAreaInsets();

  const sheetOffset = useRef(new Animated.Value(0)).current;

  const openSheet = useCallback(() => {
    // BUG: Without this line scrolling works
    sheetOffset.setValue(0);

    Animated.timing(sheetOffset, {
      toValue: 1,
      duration: 300,
      // BUG: If this is `false`, scrolling works
      useNativeDriver: true,
    }).start();
  }, [sheetOffset]);

  const closeSheet = useCallback(() => {
    Animated.timing(sheetOffset, {
      toValue: 0,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [sheetOffset]);

  const sheetTranslateY = sheetOffset.interpolate({
    inputRange: [0, 1],
    outputRange: [500, 0],
  });

  const backgroundColor = sheetOffset.interpolate({
    inputRange: [0, 1],
    outputRange: ['#ffffff', '#f0f0f0'],
  });

  return (
    <Animated.View style={[styles.container, { backgroundColor }]}>
      <View
        style={[styles.buttonContainer, { paddingTop: safeAreaInsets.top }]}
      >
        <Button title="Open Sheet" onPress={openSheet} />
        <Button title="Close Sheet" onPress={closeSheet} />
      </View>
      <Animated.View
        style={[
          styles.bottomSheet,
          { transform: [{ translateY: sheetTranslateY }] },
        ]}
      >
        <ScrollView>
          {Array.from({ length: 50 }).map((_, i) => (
            <View key={i} style={styles.sheetRow}>
              <Text>Item {i + 1}</Text>
            </View>
          ))}
        </ScrollView>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  buttonContainer: {
    display: 'flex',
    gap: 16,
    backgroundColor: 'white',
    borderRadius: 16,
  },
  bottomSheet: {
    position: 'absolute',
    backgroundColor: 'white',
    bottom: 0,
    left: 0,
    right: 0,
    top: 500,
  },
  sheetRow: {
    padding: 16,
  },
});

export default App;
