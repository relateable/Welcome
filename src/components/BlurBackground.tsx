import { createContext, useContext, useRef, type ComponentRef, type RefObject } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { BlurTargetView } from 'expo-blur';

const backgroundImage = require('../../assets/images/login-background.jpg');

type BlurTargetRef = RefObject<ComponentRef<typeof View> | null>;

const BlurTargetContext = createContext<BlurTargetRef | undefined>(undefined);

/**
 * Draws the app background image inside a BlurTargetView so any BlurView on top of it
 * can really blur it on Android (iOS blurs whatever is behind it automatically).
 */
export function BlurBackground({ children }: { children: React.ReactNode }) {
  const targetRef = useRef<ComponentRef<typeof View>>(null);

  return (
    <BlurTargetContext.Provider value={targetRef}>
      <BlurTargetView ref={targetRef} style={StyleSheet.absoluteFill} pointerEvents="none">
        {/* "stretch" fills the whole screen edge to edge with the entire image, nothing cropped */}
        <Image source={backgroundImage} resizeMode="stretch" style={StyleSheet.absoluteFill} />
      </BlurTargetView>
      {children}
    </BlurTargetContext.Provider>
  );
}

/** Pass the result to a BlurView's `blurTarget` prop. */
export function useBackgroundBlurTarget() {
  return useContext(BlurTargetContext);
}
