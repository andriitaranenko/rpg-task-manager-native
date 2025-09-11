import { useRef, useEffect } from 'react';
import {
  Animated,
  Dimensions,
  PanResponder,
  StyleSheet,
  View,
  TouchableWithoutFeedback,
} from 'react-native';
import { useTheme } from '../hooks/useTheme';
import { COLORS } from '../styles/consts';

interface BottomSheetProps {
  visible: boolean;
  onClose: () => void;
  children: React.ReactNode;
  heightPercent?: number; // 0.0 - 1.0
  title?: string;
  onAction?: () => void;
  actionLabel?: string;
}

const SCREEN_HEIGHT = Dimensions.get('window').height;

export function BottomSheet({
  visible,
  onClose,
  children,
  heightPercent = 0.95,
  title = 'New Todo',
  onAction,
  actionLabel = 'Save',
}: BottomSheetProps) {
  const translateY = useRef(new Animated.Value(SCREEN_HEIGHT)).current;
  const theme = useTheme();
  const sheetHeight = SCREEN_HEIGHT * heightPercent;

  const styles = StyleSheet.create({
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingBottom: 12,
      borderBottomWidth: 1,
      borderColor: theme.borderColor,
      marginBottom: 12,
    },
    headerButton: {
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: 8,
    },
    headerButtonText: {
      fontSize: 16,
      color: COLORS.buttonPrimary,
      fontWeight: 'bold',
    },
    headerActionText: {
      color: COLORS.buttonPrimary,
    },
    headerTitle: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
    },
    headerTitleText: {
      fontSize: 18,
      fontWeight: 'bold',
      color: theme.textColor,
    },
    overlay: {
      ...StyleSheet.absoluteFillObject,
      zIndex: 100,
      justifyContent: 'flex-end',
    },
    backdrop: {
      ...StyleSheet.absoluteFillObject,
      backgroundColor: 'rgba(0,0,0,0.3)',
    },
    sheet: {
      backgroundColor: theme.backgroundColor,
      borderTopLeftRadius: 20,
      borderTopRightRadius: 20,
      padding: 16,
      elevation: 10,
      shadowColor: theme.shadowColor,
      shadowOffset: { width: 0, height: -2 },
      shadowOpacity: 0.2,
      shadowRadius: 8,
    },
  });

  // Animate in/out
  useEffect(() => {
    Animated.timing(translateY, {
      toValue: visible ? SCREEN_HEIGHT - sheetHeight : SCREEN_HEIGHT,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [visible, sheetHeight, translateY]);

  // PanResponder for swipe down to close
  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, gestureState) => gestureState.dy > 10,
      onPanResponderMove: (_, gestureState) => {
        if (gestureState.dy > 0) {
          translateY.setValue(SCREEN_HEIGHT - sheetHeight + gestureState.dy);
        }
      },
      onPanResponderRelease: (_, gestureState) => {
        if (gestureState.dy > 80) {
          Animated.timing(translateY, {
            toValue: SCREEN_HEIGHT,
            duration: 200,
            useNativeDriver: true,
          }).start(() => handleClose());
        } else {
          Animated.timing(translateY, {
            toValue: SCREEN_HEIGHT - sheetHeight,
            duration: 200,
            useNativeDriver: true,
          }).start();
        }
      },
    }),
  ).current;

  if (!visible) return null;

  // Animate close
  function handleClose(): void {
    Animated.timing(translateY, {
      toValue: SCREEN_HEIGHT,
      duration: 200,
      useNativeDriver: true,
    }).start(() => {
      onClose();
    });
  }

  return (
    <View style={styles.overlay}>
      <TouchableWithoutFeedback onPress={() => handleClose()}>
        <View style={styles.backdrop} />
      </TouchableWithoutFeedback>
      <Animated.View
        style={[
          styles.sheet,
          { height: sheetHeight, transform: [{ translateY }] },
        ]}
        {...panResponder.panHandlers}
      >
        <View style={[styles.header]}>
          <TouchableWithoutFeedback onPress={() => handleClose()}>
            <View style={styles.headerButton}>
              <Animated.Text style={styles.headerButtonText}>
                Cancel
              </Animated.Text>
            </View>
          </TouchableWithoutFeedback>
          <View style={styles.headerTitle}>
            <Animated.Text style={[styles.headerTitleText]}>
              {title}
            </Animated.Text>
          </View>
          <TouchableWithoutFeedback onPress={onAction}>
            <View style={styles.headerButton}>
              <Animated.Text
                style={[styles.headerButtonText, styles.headerActionText]}
              >
                {actionLabel}
              </Animated.Text>
            </View>
          </TouchableWithoutFeedback>
        </View>
        {children}
      </Animated.View>
    </View>
  );
}
