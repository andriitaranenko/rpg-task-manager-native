import { ReactNode, useState } from 'react';
import {
  Text,
  View,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { useForm } from 'react-hook-form';
import { AddTodoBottomSheet } from './AddTodoBottomSheet';
import { CustomButton } from '../../shared/components/CustomButton';
import { useTheme } from '../../shared/hooks/useTheme';
import { COLORS } from '../../shared/styles/consts';

export interface Todo {
  id: string;
  title: string;
  description: string;
}

export type TodoInput = Omit<Todo, 'id'>;

interface TodoListProps {}
interface TodoProps {
  item: Todo;
  removeTodo: (item: Todo) => void;
}
const initialTodos: Todo[] = [
  { id: '1', title: 'Task 1', description: 'Description 1' },
  { id: '2', title: 'Task 2', description: 'Description 2' },
  { id: '3', title: 'Task 3', description: 'Description 3' },
];
let nextId = initialTodos.length;

function Todo({ item, removeTodo }: TodoProps) {
  const theme = useTheme();

  const styles = StyleSheet.create({
    item: {
      padding: 16,
      marginBottom: 8,
      backgroundColor: theme.cardBg,
      boxShadow: theme.shadowColor,
      borderRadius: 8,
      display: 'flex',
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
    },
    itemContent: {
      display: 'flex',
      flexDirection: 'column',
      flexGrow: 1,
      flexShrink: 1,
      rowGap: 4,
    },
    removeButton: {
      color: COLORS.textLight,
      fontSize: 16,
    },
  });

  return (
    <View style={styles.item}>
      <View style={styles.itemContent}>
        <Text>{item.title}</Text>
        <Text>{item.description}</Text>
      </View>

      <TouchableOpacity onPress={() => removeTodo(item)}>
        <Text style={[styles.removeButton]}>x</Text>
      </TouchableOpacity>
    </View>
  );
}

export function TodoList({}: TodoListProps): ReactNode {
  const [todos, setTodos] = useState<Todo[]>([...initialTodos]);
  const [bottomSheetOpened, setBottomSheetOpened] = useState(false);
  const theme = useTheme();

  const styles = StyleSheet.create({
    container: {
      flex: 1, // full screen
      padding: 16,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
    },
    header: {
      display: 'flex',
      flexDirection: 'row',
      justifyContent: 'space-between',
      width: '100%',
      alignItems: 'center',
      marginBottom: 16,

      fontSize: 24,
      fontWeight: 'bold',
      textAlign: 'center',
    },
    headerAddButton: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 100,
      backgroundColor: COLORS.buttonPrimary,
      width: 32,
      height: 32,
    },
    headerAddButtonText: {
      fontSize: 20,
      fontWeight: 'bold',
      color: COLORS.buttonPrimaryText,
    },
    heading: {
      fontSize: 24,
      fontWeight: 'bold',
      textAlign: 'center',
      color: theme.textColor,
    },
    headingDark: {
      color: '#eee',
    },
    list: {
      flex: 1,
    },
    item: {
      padding: 16,
      marginBottom: 8,
      backgroundColor: theme.backgroundColor,
      borderRadius: 8,
      display: 'flex',
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
    },
    itemContent: {
      display: 'flex',
      flexDirection: 'column',
      flexGrow: 1,
      flexShrink: 1,
      rowGap: 4,
    },
    removeButton: {
      color: '#222',
      fontSize: 16,
    },
  });

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      title: '',
      description: '',
    },
  });

  function openBottomSheet(): void {
    setBottomSheetOpened(true);
  }

  function addTodo(): void {
    setTodos([
      { id: (nextId + 1).toString(), ...(control._formValues as TodoInput) },
      ...todos,
    ]);
    nextId++;
    setBottomSheetOpened(false);
    control._reset();
  }

  function removeTodo(item: Todo): void {
    setTodos(todos.filter(todo => todo.id !== item.id));
  }

  return (
    <View style={styles.container}>
      <AddTodoBottomSheet
        bottomSheetOpened={bottomSheetOpened}
        control={control}
        dismissBottomSheet={() => {
          setBottomSheetOpened(false);
          control._reset();
        }}
        addTodo={() => {
          handleSubmit(() => {
            addTodo();
            setBottomSheetOpened(false);
          })();
        }}
        errors={errors}
      />

      <View style={styles.header}>
        <View />
        <Text style={[styles.heading]}>TODOS</Text>
        <CustomButton
          onPress={openBottomSheet}
          customStyles={styles.headerAddButton}
        >
          <Text style={styles.headerAddButtonText}>+</Text>
        </CustomButton>
      </View>

      <FlatList
        style={styles.list}
        data={todos}
        renderItem={({ item }) => <Todo item={item} removeTodo={removeTodo} />}
      />
    </View>
  );
}
