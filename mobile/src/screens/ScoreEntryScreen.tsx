import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useUpdateTeamScore } from '../hooks/useTeams';
import type { ScoreEntryScreenProps } from '../types/navigation';

export function ScoreEntryScreen({ route, navigation }: ScoreEntryScreenProps) {
  const { teamId } = route.params;
  const [score, setScore] = useState('');
  const updateScoreMutation = useUpdateTeamScore();

  const handleSubmit = async () => {
    const numericScore = parseInt(score, 10);

    if (isNaN(numericScore) || numericScore < 0) {
      Alert.alert('Invalid Score', 'Please enter a valid score');
      return;
    }

    try {
      await updateScoreMutation.mutateAsync({ teamId, score: numericScore });
      Alert.alert('Success', 'Score updated successfully', [
        {
          text: 'OK',
          onPress: () => navigation.goBack(),
        },
      ]);
    } catch (error) {
      Alert.alert('Error', 'Failed to update score. Please try again.');
    }
  };

  const incrementScore = (delta: number) => {
    const current = parseInt(score, 10) || 0;
    const newScore = Math.max(0, current + delta);
    setScore(newScore.toString());
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={styles.content}>
        <Text style={styles.title}>Update Score</Text>
        <Text style={styles.subtitle}>Enter the new score for this team</Text>

        <View style={styles.scoreInputContainer}>
          <TouchableOpacity
            style={styles.adjustButton}
            onPress={() => incrementScore(-1)}
            disabled={updateScoreMutation.isPending}
          >
            <Text style={styles.adjustButtonText}>-</Text>
          </TouchableOpacity>

          <TextInput
            style={styles.scoreInput}
            value={score}
            onChangeText={setScore}
            keyboardType="number-pad"
            placeholder="0"
            placeholderTextColor="#9ca3af"
            editable={!updateScoreMutation.isPending}
          />

          <TouchableOpacity
            style={styles.adjustButton}
            onPress={() => incrementScore(1)}
            disabled={updateScoreMutation.isPending}
          >
            <Text style={styles.adjustButtonText}>+</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={[
            styles.submitButton,
            updateScoreMutation.isPending && styles.submitButtonDisabled,
          ]}
          onPress={handleSubmit}
          disabled={updateScoreMutation.isPending || !score}
        >
          {updateScoreMutation.isPending ? (
            <ActivityIndicator color="#ffffff" />
          ) : (
            <Text style={styles.submitButtonText}>Update Score</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.cancelButton}
          onPress={() => navigation.goBack()}
          disabled={updateScoreMutation.isPending}
        >
          <Text style={styles.cancelButtonText}>Cancel</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  content: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#111827',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#6b7280',
    textAlign: 'center',
    marginBottom: 40,
  },
  scoreInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 32,
  },
  adjustButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#10b981',
    justifyContent: 'center',
    alignItems: 'center',
  },
  adjustButtonText: {
    fontSize: 32,
    fontWeight: '600',
    color: '#ffffff',
  },
  scoreInput: {
    width: 120,
    height: 80,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    fontSize: 48,
    fontWeight: '700',
    color: '#111827',
    textAlign: 'center',
    marginHorizontal: 20,
    borderWidth: 2,
    borderColor: '#e5e7eb',
  },
  submitButton: {
    backgroundColor: '#10b981',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12,
  },
  submitButtonDisabled: {
    opacity: 0.5,
  },
  submitButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
  },
  cancelButton: {
    paddingVertical: 16,
    alignItems: 'center',
  },
  cancelButtonText: {
    color: '#6b7280',
    fontSize: 16,
    fontWeight: '500',
  },
});
