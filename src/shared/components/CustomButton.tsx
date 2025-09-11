import { StyleSheet, TouchableOpacity } from 'react-native';

export interface CustomButtonProps {
  onPress: () => void;
  children?: React.ReactNode;
  customStyles?: Record<string, unknown>;
}

export function CustomButton({
  onPress,
  children,
  customStyles,
}: CustomButtonProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.container, customStyles]}
    >
      {children}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {},
});
