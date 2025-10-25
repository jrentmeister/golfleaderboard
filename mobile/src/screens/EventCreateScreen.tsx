import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  Platform,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { useGolfCourses } from '../hooks/useGolfCourses';
import { useCreateEvent } from '../hooks/useEvents';
import type { EventCreateScreenProps } from '../types/navigation';

export function EventCreateScreen({ navigation }: EventCreateScreenProps) {
  const [eventName, setEventName] = useState('');
  const [selectedCourseId, setSelectedCourseId] = useState('');
  const [eventDate, setEventDate] = useState('');

  const { data: golfCourses, isLoading: coursesLoading } = useGolfCourses();
  const createEventMutation = useCreateEvent();

  const selectedCourse = golfCourses?.find((c) => c.id === selectedCourseId);

  const handleSubmit = () => {
    if (!eventName || !selectedCourseId || !eventDate || !selectedCourse) {
      return;
    }

    createEventMutation.mutate(
      {
        name: eventName,
        courseName: selectedCourse.name,
        courseId: selectedCourseId,
        date: eventDate,
        par: selectedCourse.par,
      },
      {
        onSuccess: () => {
          navigation.navigate('EventList');
        },
      }
    );
  };

  const isValid = eventName && selectedCourseId && eventDate;

  if (coursesLoading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#10b981" />
        <Text style={styles.loadingText}>Loading golf courses...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <View style={styles.card}>
        <Text style={styles.title}>Create Tournament</Text>
        <Text style={styles.subtitle}>Set up your golf tournament event</Text>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Tournament Name</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g., Spring Classic Championship"
            value={eventName}
            onChangeText={setEventName}
            placeholderTextColor="#9ca3af"
          />
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Golf Course</Text>
          <View style={styles.pickerContainer}>
            <Picker
              selectedValue={selectedCourseId}
              onValueChange={(itemValue) => setSelectedCourseId(itemValue)}
              style={styles.picker}
            >
              <Picker.Item label="Select a golf course" value="" />
              {golfCourses?.map((course) => (
                <Picker.Item
                  key={course.id}
                  label={`${course.name} - ${course.city}, ${course.state} (Par ${course.par})`}
                  value={course.id}
                />
              ))}
            </Picker>
          </View>
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Event Date</Text>
          <TextInput
            style={styles.input}
            placeholder="YYYY-MM-DD"
            value={eventDate}
            onChangeText={setEventDate}
            placeholderTextColor="#9ca3af"
          />
          <Text style={styles.helperText}>Format: 2025-12-31</Text>
        </View>

        {selectedCourse && (
          <View style={styles.formGroup}>
            <Text style={styles.label}>Course Par</Text>
            <View style={styles.parDisplay}>
              <Text style={styles.parValue}>{selectedCourse.par}</Text>
            </View>
          </View>
        )}

        <TouchableOpacity
          style={[styles.submitButton, !isValid && styles.submitButtonDisabled]}
          onPress={handleSubmit}
          disabled={!isValid || createEventMutation.isPending}
          activeOpacity={0.8}
        >
          {createEventMutation.isPending ? (
            <ActivityIndicator size="small" color="#ffffff" />
          ) : (
            <Text style={styles.submitButtonText}>Create Tournament</Text>
          )}
        </TouchableOpacity>

        {createEventMutation.isError && (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>
              Failed to create event. Please try again.
            </Text>
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  contentContainer: {
    padding: 16,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f9fafb',
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 24,
  },
  formGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#f9fafb',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 16,
    color: '#111827',
  },
  pickerContainer: {
    backgroundColor: '#f9fafb',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 8,
    overflow: 'hidden',
  },
  picker: {
    height: Platform.OS === 'ios' ? 150 : 50,
  },
  helperText: {
    fontSize: 12,
    color: '#9ca3af',
    marginTop: 4,
  },
  parDisplay: {
    backgroundColor: '#f9fafb',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  parValue: {
    fontSize: 16,
    color: '#6b7280',
    fontWeight: '500',
  },
  submitButton: {
    backgroundColor: '#10b981',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
  },
  submitButtonDisabled: {
    backgroundColor: '#9ca3af',
  },
  submitButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  errorContainer: {
    backgroundColor: '#fef2f2',
    padding: 12,
    borderRadius: 8,
    marginTop: 12,
  },
  errorText: {
    color: '#ef4444',
    fontSize: 14,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#6b7280',
  },
});
