
import { StatusBar } from 'expo-status-bar';
import { BlurView } from 'expo-blur';

import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  ImageBackground,
} from 'react-native';

const name = 'andre';

export default function App() {
  return (
    <ImageBackground
      source={require('../../../assets/images/login-background.jpg')}
      style={styles.background}
      resizeMode="contain"
    >
      <StatusBar style="dark" />

      <ScrollView
        style={styles.scrollContainer}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Main Container */}
        <View style={styles.container}>

          {/* iPhone Glass Bubble Card */}
          <BlurView
            intensity={90}
            tint="regular"
            style={styles.card}
          >
            <View style={styles.cardContent}>
              <Text style={styles.welcomeText}>
                Welcome {name}
              </Text>
            </View>
          </BlurView>

        </View>
      </ScrollView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({

  background: {
    flex: 1,
    width: '100%',
    backgroundColor: '#bdbdbd',
  },

  scrollContainer: {
    flex: 1,
  },

  scrollContent: {
    flexGrow: 1,
  },

  container: {
    minHeight: 800,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 30,
  },

  card: {
    height: 220,
    width: 320,
    borderRadius: 30,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.65)',
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.18,
    shadowRadius: 15,
    elevation: 8,
  },

  cardContent: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },

  welcomeText: {
    color: '#ffffff',
    fontSize: 26,
    fontWeight: '600',
    letterSpacing: 0.5,
  },

});
