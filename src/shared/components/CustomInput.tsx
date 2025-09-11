import { ReactNode } from 'react';
import { FieldError } from 'react-hook-form';
import {
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
} from 'react-native';
import { useTheme } from '../hooks/useTheme';
import { COLORS } from '../styles/consts';

interface CustomTextInputProps extends TextInputProps {
  label: string;
  error?: FieldError;
}

export function CustomTextInput({
  label,
  ...props
}: CustomTextInputProps): ReactNode {
  const theme = useTheme();
  const styles = StyleSheet.create({
    label: {
      fontSize: 12,
      paddingHorizontal: 8,
      color: theme.textColor,
    },
    errorLabel: {
      color: COLORS.textError,
    },
    input: {
      height: 40,
      marginTop: 4,
      marginBottom: 2,
      borderWidth: 1,
      padding: 8,
      borderRadius: 8,
      borderColor: theme.borderColor,
      color: theme.textColor,
    },
    errorText: {
      height: 12,
      fontSize: 12,
      lineHeight: 12,
      color: COLORS.textError,
      paddingHorizontal: 8,
      paddingVertical: 0,
      marginVertical: 0,
    },
  });
  return (
    <View>
      <Text style={[styles.label, props.error && styles.errorLabel]}>
        {label}
      </Text>
      <TextInput
        {...props}
        placeholderTextColor={theme.placeholderTextColor}
        style={[styles.input, props.style]}
        onChangeText={text => {
          props.onChangeText?.(text);
        }}
      />
      {props.error ? (
        <Text style={styles.errorText}>{props.error.message}</Text>
      ) : (
        <Text style={styles.errorText} />
      )}
    </View>
  );
}
