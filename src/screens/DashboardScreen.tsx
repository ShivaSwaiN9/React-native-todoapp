import React, { useState, useEffect, useMemo } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  RefreshControl,
  KeyboardAvoidingView,
  Platform,
  Animated,
} from 'react-native';
import {
  TextInput,
  Button,
  Card,
  Checkbox,
  FAB,
  Text,
  Dialog,
  Portal,
  ActivityIndicator,
  IconButton,
  Chip,
  ProgressBar,
} from 'react-native-paper';
import { Swipeable } from 'react-native-gesture-handler';
import { taskService } from '../services/api';
import { Task } from '../types';

type FilterType = 'all' | 'pending' | 'completed';

const DashboardScreen = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [dialogVisible, setDialogVisible] = useState(false);
  const [editDialogVisible, setEditDialogVisible] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [taskTitle, setTaskTitle] = useState('');
  const [taskDescription, setTaskDescription] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [alertVisible, setAlertVisible] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [deleteDialogVisible, setDeleteDialogVisible] = useState(false);
  const [taskToDelete, setTaskToDelete] = useState<Task | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState<FilterType>('all');
  const [swipeableRefs, setSwipeableRefs] = useState<Map<string, Swipeable>>(new Map());
  const [searchFocused, setSearchFocused] = useState(false);

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {
      const data = await taskService.getTasks();
      setTasks(data.tasks || data || []);
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || 'Failed to load tasks';
      setAlertMessage(errorMessage);
      setAlertVisible(true);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleRefresh = () => {
    setRefreshing(true);
    loadTasks();
  };

  const handleCreateTask = async () => {
    if (!taskTitle.trim()) {
      setAlertMessage('Please enter a task title');
      setAlertVisible(true);
      return;
    }

    setSubmitting(true);
    setError('');

    try {
      const newTask = await taskService.createTask(taskTitle, taskDescription);
      setTasks([...tasks, newTask.task || newTask]);
      setDialogVisible(false);
      setTaskTitle('');
      setTaskDescription('');
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || 'Failed to create task';
      setAlertMessage(errorMessage);
      setAlertVisible(true);
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggleComplete = async (task: Task) => {
    try {
      const updatedTask = await taskService.updateTask(task.id, {
        completed: !task.completed,
      });
      setTasks(
        tasks.map((t) =>
          t.id === task.id ? updatedTask.task || updatedTask : t
        )
      );
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || 'Failed to update task';
      setAlertMessage(errorMessage);
      setAlertVisible(true);
    }
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setTaskTitle(task.title);
    setTaskDescription(task.description || '');
    setEditDialogVisible(true);
  };

  const handleUpdateTask = async () => {
    if (!taskTitle.trim() || !editingTask) {
      setAlertMessage('Please enter a task title');
      setAlertVisible(true);
      return;
    }

    setSubmitting(true);
    setError('');

    try {
      const updatedTask = await taskService.updateTask(editingTask.id, {
        title: taskTitle,
        description: taskDescription,
      });
      setTasks(
        tasks.map((t) =>
          t.id === editingTask.id ? updatedTask.task || updatedTask : t
        )
      );
      setEditDialogVisible(false);
      setEditingTask(null);
      setTaskTitle('');
      setTaskDescription('');
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || 'Failed to update task';
      setAlertMessage(errorMessage);
      setAlertVisible(true);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteClick = (task: Task) => {
    setTaskToDelete(task);
    setDeleteDialogVisible(true);
  };

  const handleConfirmDelete = async () => {
    if (!taskToDelete) return;

    try {
      await taskService.deleteTask(taskToDelete.id);
      setTasks(tasks.filter((t) => t.id !== taskToDelete.id));
      setDeleteDialogVisible(false);
      setTaskToDelete(null);
      swipeableRefs.get(taskToDelete.id)?.close();
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || 'Failed to delete task';
      setAlertMessage(errorMessage);
      setAlertVisible(true);
      setDeleteDialogVisible(false);
      setTaskToDelete(null);
    }
  };

  const handleSwipeDelete = async (task: Task) => {
    try {
      await taskService.deleteTask(task.id);
      setTasks(tasks.filter((t) => t.id !== task.id));
      swipeableRefs.get(task.id)?.close();
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || 'Failed to delete task';
      setAlertMessage(errorMessage);
      setAlertVisible(true);
      swipeableRefs.get(task.id)?.close();
    }
  };

  const handleSwipeComplete = async (task: Task) => {
    try {
      const updatedTask = await taskService.updateTask(task.id, {
        completed: !task.completed,
      });
      setTasks(
        tasks.map((t) =>
          t.id === task.id ? updatedTask.task || updatedTask : t
        )
      );
      swipeableRefs.get(task.id)?.close();
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || 'Failed to update task';
      setAlertMessage(errorMessage);
      setAlertVisible(true);
      swipeableRefs.get(task.id)?.close();
    }
  };

  const filteredTasks = useMemo(() => {
    let filtered = tasks;

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (task) =>
          task.title.toLowerCase().includes(query) ||
          (task.description && task.description.toLowerCase().includes(query))
      );
    }

    if (filter === 'pending') {
      filtered = filtered.filter((task) => !task.completed);
    } else if (filter === 'completed') {
      filtered = filtered.filter((task) => task.completed);
    }

    return filtered;
  }, [tasks, searchQuery, filter]);

  const taskStats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter((t) => t.completed).length;
    const pending = total - completed;
    const completionPercentage = total > 0 ? completed / total : 0;
    return { total, completed, pending, completionPercentage };
  }, [tasks]);

  const renderRightActions = (progress: Animated.AnimatedInterpolation, task: Task) => {
    const scale = progress.interpolate({
      inputRange: [0, 1],
      outputRange: [0.8, 1],
    });

    return (
      <View style={styles.rightAction}>
        <Animated.View style={[styles.actionButton, { transform: [{ scale }] }]}>
          <IconButton
            icon="check-circle"
            iconColor="#fff"
            size={28}
            onPress={() => handleSwipeComplete(task)}
          />
          <Text style={styles.actionText}>Complete</Text>
        </Animated.View>
      </View>
    );
  };

  const renderLeftActions = (progress: Animated.AnimatedInterpolation, task: Task) => {
    const scale = progress.interpolate({
      inputRange: [0, 1],
      outputRange: [0.8, 1],
    });

    return (
      <View style={styles.leftAction}>
        <Animated.View style={[styles.actionButton, { transform: [{ scale }] }]}>
          <IconButton
            icon="delete"
            iconColor="#fff"
            size={28}
            onPress={() => handleSwipeDelete(task)}
          />
          <Text style={styles.actionText}>Delete</Text>
        </Animated.View>
      </View>
    );
  };

  const renderTask = ({ item }: { item: Task }) => {
    return (
      <Swipeable
        ref={(ref) => {
          if (ref) {
            swipeableRefs.set(item.id, ref);
          } else {
            swipeableRefs.delete(item.id);
          }
        }}
        renderRightActions={(progress) => renderRightActions(progress, item)}
        renderLeftActions={(progress) => renderLeftActions(progress, item)}
        onSwipeableWillOpen={() => {
          swipeableRefs.forEach((ref, id) => {
            if (id !== item.id && ref) {
              ref.close();
            }
          });
        }}
      >
        <Card
          style={[styles.taskCard, item.completed && styles.completedTask]}
        >
          <Card.Content>
            <View style={styles.taskRow}>
              <Checkbox
                status={item.completed ? 'checked' : 'unchecked'}
                onPress={() => handleToggleComplete(item)}
              />
              <View style={styles.taskContent}>
                <Text
                  variant="titleMedium"
                  style={item.completed && styles.completedText}
                >
                  {item.title}
                </Text>
                {item.description && (
                  <Text
                    variant="bodyMedium"
                    style={[
                      styles.description,
                      item.completed && styles.completedText,
                    ]}
                  >
                    {item.description}
                  </Text>
                )}
              </View>
              <IconButton
                icon="pencil"
                iconColor="#6200ee"
                size={24}
                onPress={() => handleEditTask(item)}
              />
              <IconButton
                icon="delete"
                iconColor="#d32f2f"
                size={24}
                onPress={() => handleDeleteClick(item)}
              />
            </View>
          </Card.Content>
        </Card>
      </Swipeable>
    );
  };

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <View style={styles.container}>
        {tasks.length > 0 && (
          <View style={styles.statsContainer}>
            <Card style={styles.statsCard}>
              <Card.Content>
                <View style={styles.statsRow}>
                  <View style={styles.statItem}>
                    <Text variant="headlineMedium" style={styles.statNumber}>
                      {taskStats.total}
                    </Text>
                    <Text variant="bodySmall" style={styles.statLabel}>
                      Total Tasks
                    </Text>
                  </View>
                  <View style={styles.statDivider} />
                  <View style={styles.statItem}>
                    <Text variant="headlineMedium" style={[styles.statNumber, styles.completedStat]}>
                      {taskStats.completed}
                    </Text>
                    <Text variant="bodySmall" style={styles.statLabel}>
                      Completed
                    </Text>
                  </View>
                  <View style={styles.statDivider} />
                  <View style={styles.statItem}>
                    <Text variant="headlineMedium" style={[styles.statNumber, styles.pendingStat]}>
                      {taskStats.pending}
                    </Text>
                    <Text variant="bodySmall" style={styles.statLabel}>
                      Pending
                    </Text>
                  </View>
                </View>
                <View style={styles.progressContainer}>
                  <View style={styles.progressHeader}>
                    <Text variant="bodySmall" style={styles.progressLabel}>
                      Progress
                    </Text>
                    <Text variant="bodySmall" style={styles.progressPercent}>
                      {Math.round(taskStats.completionPercentage * 100)}%
                    </Text>
                  </View>
                  <ProgressBar
                    progress={taskStats.completionPercentage}
                    color="#4caf50"
                    style={styles.progressBar}
                  />
                </View>
              </Card.Content>
            </Card>
          </View>
        )}

        <View style={styles.searchContainer}>
          <TextInput
            mode="outlined"
            placeholder="Search tasks..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            style={[
              styles.searchInput,
              searchFocused && styles.searchInputFocused,
            ]}
            contentStyle={styles.searchInputContent}
            left={<TextInput.Icon icon="magnify" />}
            right={
              searchQuery ? (
                <TextInput.Icon
                  icon="close-circle"
                  onPress={() => setSearchQuery('')}
                />
              ) : null
            }
            outlineColor="#e0e0e0"
            activeOutlineColor="#6200ee"
            outlineStyle={styles.searchInputOutline}
          />
        </View>

        <View style={styles.filterContainer}>
          <Chip
            selected={filter === 'all'}
            onPress={() => setFilter('all')}
            icon={filter === 'all' ? 'check-circle' : 'format-list-bulleted'}
            iconStyle={styles.filterChipIcon}
            style={[
              styles.filterChip,
              filter === 'all' ? styles.filterChipSelected : styles.filterChipUnselected,
            ]}
            selectedColor="#6200ee"
            mode={filter === 'all' ? 'flat' : 'outlined'}
            textStyle={[filter === 'all' ? styles.filterChipTextSelected : styles.filterChipText, styles.filterChipTextSize]}
            compact
          >
            All ({tasks.length})
          </Chip>
          <Chip
            selected={filter === 'pending'}
            onPress={() => setFilter('pending')}
            icon={filter === 'pending' ? 'check-circle' : 'clock-outline'}
            iconStyle={styles.filterChipIcon}
            style={[
              styles.filterChip,
              filter === 'pending' ? styles.filterChipSelectedPending : styles.filterChipUnselected,
            ]}
            selectedColor="#ff9800"
            mode={filter === 'pending' ? 'flat' : 'outlined'}
            textStyle={[filter === 'pending' ? styles.filterChipTextSelectedPending : styles.filterChipText, styles.filterChipTextSize]}
            compact
          >
            Pending ({taskStats.pending})
          </Chip>
          <Chip
            selected={filter === 'completed'}
            onPress={() => setFilter('completed')}
            icon={filter === 'completed' ? 'check-circle' : 'check-circle-outline'}
            iconStyle={styles.filterChipIcon}
            style={[
              styles.filterChip,
              styles.filterChipLast,
              filter === 'completed' ? styles.filterChipSelectedCompleted : styles.filterChipUnselected,
            ]}
            selectedColor="#4caf50"
            mode={filter === 'completed' ? 'flat' : 'outlined'}
            textStyle={[filter === 'completed' ? styles.filterChipTextSelectedCompleted : styles.filterChipText, styles.filterChipTextSize]}
            compact
          >
            Completed ({taskStats.completed})
          </Chip>
        </View>

        {tasks.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text variant="headlineSmall" style={styles.emptyText}>
              No tasks yet
            </Text>
            <Text variant="bodyMedium" style={styles.emptySubtext}>
              Tap the + button to create your first task
            </Text>
          </View>
        ) : filteredTasks.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text variant="headlineSmall" style={styles.emptyText}>
              No tasks found
            </Text>
            <Text variant="bodyMedium" style={styles.emptySubtext}>
              Try adjusting your search or filter
            </Text>
          </View>
        ) : (
          <FlatList
            data={filteredTasks}
            renderItem={renderTask}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContent}
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
            }
          />
        )}

        <FAB
          icon="plus"
          style={styles.fab}
          onPress={() => setDialogVisible(true)}
        />

        <Portal>
          <Dialog
            visible={dialogVisible}
            onDismiss={() => {
              setDialogVisible(false);
              setTaskTitle('');
              setTaskDescription('');
            }}
            style={styles.dialog}
          >
            <Dialog.Title>Create New Task</Dialog.Title>
            <Dialog.Content>
              <TextInput
                label="Task Title"
                value={taskTitle}
                onChangeText={setTaskTitle}
                mode="outlined"
                style={styles.dialogInput}
                autoFocus
              />
              <TextInput
                label="Description (Optional)"
                value={taskDescription}
                onChangeText={setTaskDescription}
                mode="outlined"
                style={styles.dialogInput}
                multiline
                numberOfLines={3}
              />
            </Dialog.Content>
            <Dialog.Actions>
              <Button onPress={() => {
                setDialogVisible(false);
                setTaskTitle('');
                setTaskDescription('');
              }}>Cancel</Button>
              <Button
                onPress={handleCreateTask}
                loading={submitting}
                disabled={submitting}
              >
                Create
              </Button>
            </Dialog.Actions>
          </Dialog>

          <Dialog
            visible={editDialogVisible}
            onDismiss={() => {
              setEditDialogVisible(false);
              setEditingTask(null);
              setTaskTitle('');
              setTaskDescription('');
            }}
            style={styles.dialog}
          >
            <Dialog.Title>Edit Task</Dialog.Title>
            <Dialog.Content>
              <TextInput
                label="Task Title"
                value={taskTitle}
                onChangeText={setTaskTitle}
                mode="outlined"
                style={styles.dialogInput}
                autoFocus
              />
              <TextInput
                label="Description (Optional)"
                value={taskDescription}
                onChangeText={setTaskDescription}
                mode="outlined"
                style={styles.dialogInput}
                multiline
                numberOfLines={3}
              />
            </Dialog.Content>
            <Dialog.Actions>
              <Button onPress={() => {
                setEditDialogVisible(false);
                setEditingTask(null);
                setTaskTitle('');
                setTaskDescription('');
              }}>Cancel</Button>
              <Button
                onPress={handleUpdateTask}
                loading={submitting}
                disabled={submitting}
              >
                Update
              </Button>
            </Dialog.Actions>
          </Dialog>

          <Dialog
            visible={deleteDialogVisible}
            onDismiss={() => {
              setDeleteDialogVisible(false);
              setTaskToDelete(null);
            }}
          >
            <Dialog.Title>Delete Task</Dialog.Title>
            <Dialog.Content>
              <Text variant="bodyMedium">
                Are you sure you want to delete "{taskToDelete?.title}"? This action cannot be undone.
              </Text>
            </Dialog.Content>
            <Dialog.Actions>
              <Button onPress={() => {
                setDeleteDialogVisible(false);
                setTaskToDelete(null);
              }}>
                Cancel
              </Button>
              <Button
                onPress={handleConfirmDelete}
                textColor="#d32f2f"
              >
                Delete
              </Button>
            </Dialog.Actions>
          </Dialog>

          <Dialog
            visible={alertVisible}
            onDismiss={() => setAlertVisible(false)}
          >
            <Dialog.Title>Error</Dialog.Title>
            <Dialog.Content>
              <Text variant="bodyMedium">{alertMessage}</Text>
            </Dialog.Content>
            <Dialog.Actions>
              <Button onPress={() => setAlertVisible(false)}>OK</Button>
            </Dialog.Actions>
          </Dialog>
        </Portal>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statsContainer: {
    padding: 16,
    paddingBottom: 8,
  },
  statsCard: {
    elevation: 3,
    borderRadius: 12,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginBottom: 16,
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statNumber: {
    fontWeight: 'bold',
    color: '#6200ee',
    marginBottom: 4,
  },
  completedStat: {
    color: '#4caf50',
  },
  pendingStat: {
    color: '#ff9800',
  },
  statLabel: {
    color: '#666',
    fontSize: 12,
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: '#e0e0e0',
  },
  progressContainer: {
    marginTop: 8,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  progressLabel: {
    color: '#666',
    fontWeight: '500',
  },
  progressPercent: {
    color: '#4caf50',
    fontWeight: 'bold',
  },
  progressBar: {
    height: 8,
    borderRadius: 4,
  },
  searchContainer: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  searchInput: {
    backgroundColor: '#fff',
    borderRadius: 30,
    height: 50,
  },
  searchInputContent: {
    borderRadius: 30,
  },
  searchInputOutline: {
    borderRadius: 30,
  },
  searchInputFocused: {
    borderColor: '#6200ee',
  },
  filterContainer: {
    flexDirection: 'row',
    paddingLeft: 16,
    paddingRight: 16,
    paddingBottom: 16,
    paddingTop: 8,
    gap: 4,
    flexWrap: 'nowrap',
    width: '100%',
  },
  filterChip: {
    marginRight: 4,
    flex: 1,
    minWidth: 0,
    maxWidth: '100%',
    paddingHorizontal: 0,
    height: 30,
    paddingVertical: 0,
    marginVertical: 0,
  },
  filterChipLast: {
    marginRight: 0,
  },
  filterChipIcon: {
    marginLeft: 2,
    marginRight: 0,
    width: 14,
    height: 14,
  },
  filterChipUnselected: {
    backgroundColor: '#424242',
    borderColor: '#424242',
  },
  filterChipSelected: {
    backgroundColor: '#6200ee',
  },
  filterChipSelectedPending: {
    backgroundColor: '#ff9800',
  },
  filterChipSelectedCompleted: {
    backgroundColor: '#4caf50',
  },
  filterChipText: {
    color: '#ffffff',
  },
  filterChipTextSize: {
    fontSize: 9,
    paddingHorizontal: 0,
    marginHorizontal: 0,
    paddingLeft: 1,
    paddingRight: 1,
    lineHeight: 12,
  },
  filterChipTextSelected: {
    color: '#ffffff',
    fontWeight: 'bold',
  },
  filterChipTextSelectedPending: {
    color: '#ffffff',
    fontWeight: 'bold',
  },
  filterChipTextSelectedCompleted: {
    color: '#ffffff',
    fontWeight: 'bold',
  },
  listContent: {
    padding: 16,
    paddingTop: 8,
    paddingBottom: 80,
  },
  taskCard: {
    marginBottom: 12,
    elevation: 2,
  },
  completedTask: {
    opacity: 0.6,
  },
  taskRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  taskContent: {
    flex: 1,
    marginLeft: 12,
  },
  description: {
    marginTop: 4,
    color: '#666',
  },
  completedText: {
    textDecorationLine: 'line-through',
    color: '#999',
  },
  rightAction: {
    flex: 1,
    backgroundColor: '#4caf50',
    justifyContent: 'center',
    alignItems: 'flex-end',
    marginBottom: 12,
    borderRadius: 8,
    paddingRight: 20,
  },
  leftAction: {
    flex: 1,
    backgroundColor: '#d32f2f',
    justifyContent: 'center',
    alignItems: 'flex-start',
    marginBottom: 12,
    borderRadius: 8,
    paddingLeft: 20,
  },
  actionButton: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 12,
    marginTop: 4,
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  emptyText: {
    marginBottom: 8,
    color: '#666',
  },
  emptySubtext: {
    color: '#999',
    textAlign: 'center',
  },
  dialogInput: {
    marginBottom: 16,
  },
  dialog: {
    marginTop: -100,
  },
});

export default DashboardScreen;

