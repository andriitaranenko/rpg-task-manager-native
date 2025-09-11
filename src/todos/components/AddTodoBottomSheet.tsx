import { StyleSheet, View } from 'react-native';
import { Control, Controller, FieldErrors } from 'react-hook-form';

import { BottomSheet } from '../../shared/components/BottomSheet';
import { CustomTextInput } from '../../shared/components/CustomInput';
import { TodoInput } from './todos';
import { COLORS } from '../../shared/styles/consts';

export interface AddTodoBottomSheetProps {
  bottomSheetOpened: boolean;
  control: Control<TodoInput>;
  dismissBottomSheet: () => void;
  addTodo: () => void;
  errors: FieldErrors<TodoInput>;
}

export function AddTodoBottomSheet({
  bottomSheetOpened,
  control,
  dismissBottomSheet,
  addTodo,
  errors,
}: AddTodoBottomSheetProps) {
  return (
    <BottomSheet
      visible={bottomSheetOpened}
      onClose={dismissBottomSheet}
      onAction={addTodo}
    >
      <View style={styles.content}>
        <Controller
          control={control}
          rules={{ required: 'Title is required.' }}
          render={({ field: { onChange, onBlur, value } }) => (
            <CustomTextInput
              style={[errors.title && styles.inputError]}
              placeholder="Title"
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
              label="Title"
              error={errors.title}
            />
          )}
          name="title"
        />

        <Controller
          control={control}
          render={({ field: { onChange, onBlur, value } }) => (
            <CustomTextInput
              placeholder="Description"
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
              label="Description"
            />
          )}
          name="description"
        />
      </View>
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  content: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    rowGap: 8,
  },
  inputError: {
    borderColor: COLORS.textError,
  },
});
