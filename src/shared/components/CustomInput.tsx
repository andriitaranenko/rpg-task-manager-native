import { ReactNode } from 'react';
import { FieldError } from 'react-hook-form';
import {
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
} from 'react-native';

interface CustomTextInputProps extends TextInputProps {
  label: string;
  error?: FieldError;
}

export function CustomTextInput({
  label,
  ...props
}: CustomTextInputProps): ReactNode {
  return (
    <View>
      <Text style={[styles.label, props.error && styles.errorLabel]}>
        {label}
      </Text>
      <TextInput
        {...props}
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

const styles = StyleSheet.create({
  label: {
    fontSize: 12,
    paddingHorizontal: 8,
  },
  errorLabel: {
    color: '#ee5757ff',
  },
  input: {
    height: 40,
    marginTop: 4,
    marginBottom: 2,
    borderWidth: 1,
    padding: 8,
    borderRadius: 8,
  },
  errorText: {
    height: 12,
    fontSize: 12,
    lineHeight: 12,
    color: '#ee5757ff',
    paddingHorizontal: 8,
    paddingVertical: 0,
    marginVertical: 0,
  },
});
