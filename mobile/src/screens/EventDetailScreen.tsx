import React, { useMemo } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  RefreshControl,
  TouchableOpacity,
} from 'react-native';
import { useEvent } from '../hooks/useEvents';
import { useTeams, useTeamRealtime } from '../hooks/useTeams';
import type { EventDetailScreenProps } from '../types/navigation';
import type { Team } from '@shared/schema';

export function EventDetailScreen({ route, navigation }: EventDetailScreenProps) {
  const { eventId } = route.params;
  const { data: event, isLoading: eventLoading } = useEvent(eventId);
  const { data: teams, isLoading: teamsLoading, refetch, isRefetching } = useTeams(eventId);

  // Enable real-time updates via socket.io
  useTeamRealtime(eventId);

  // Sort teams by score (lowest to highest, as this is golf)
  const sortedTeams = useMemo(() => {
    if (!teams) return [];
    return [...teams].sort((a, b) => a.currentScore - b.currentScore);
  }, [teams]);

  // Calculate position and score relative to par
  const getScoreDisplay = (score: number, par: number) => {
    const diff = score - par;
    if (diff === 0) return 'E';
    if (diff > 0) return `+${diff}`;
    return `${diff}`;
  };

  const renderTeamItem = ({ item, index }: { item: Team; index: number }) => {
    const position = index + 1;
    const scoreToPar = event ? getScoreDisplay(item.currentScore, event.par) : item.currentScore;

    return (
      <TouchableOpacity
        style={[styles.teamCard, index === 0 && styles.leadingTeamCard]}
        activeOpacity={0.7}
        onPress={() => navigation.navigate('ScoreEntry', { eventId, teamId: item.id })}
      >
        <View style={styles.teamPosition}>
          <Text style={[styles.positionText, index === 0 && styles.leadingPositionText]}>
            {position}
          </Text>
        </View>

        <View style={styles.teamInfo}>
          <Text style={[styles.teamName, index === 0 && styles.leadingTeamName]}>
            {item.name}
          </Text>
          {item.playerNames && item.playerNames.length > 0 && (
            <Text style={styles.playerNames}>
              {item.playerNames.join(', ')}
            </Text>
          )}
        </View>

        <View style={styles.scoreContainer}>
          <Text style={[styles.scoreToPar, index === 0 && styles.leadingScore]}>
            {scoreToPar}
          </Text>
          <Text style={styles.totalScore}>{item.currentScore}</Text>
        </View>
      </TouchableOpacity>
    );
  };

  const renderHeader = () => {
    if (!event) return null;

    return (
      <View style={styles.eventHeader}>
        <Text style={styles.eventTitle}>{event.name}</Text>
        <Text style={styles.courseInfo}>{event.courseName}</Text>
        <View style={styles.eventMeta}>
          <Text style={styles.eventDate}>{event.date}</Text>
          <Text style={styles.eventPar}>Par {event.par}</Text>
        </View>
      </View>
    );
  };

  if (eventLoading || teamsLoading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#10b981" />
        <Text style={styles.loadingText}>Loading leaderboard...</Text>
      </View>
    );
  }

  if (!teams || teams.length === 0) {
    return (
      <View style={styles.container}>
        {renderHeader()}
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No teams yet</Text>
          <Text style={styles.emptySubtext}>
            Teams will appear here once they're added to the event
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={sortedTeams}
        renderItem={renderTeamItem}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={renderHeader}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl
            refreshing={isRefetching}
            onRefresh={refetch}
            tintColor="#10b981"
          />
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f9fafb',
  },
  listContent: {
    paddingBottom: 20,
  },
  eventHeader: {
    backgroundColor: '#ffffff',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
    marginBottom: 12,
  },
  eventTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 4,
  },
  courseInfo: {
    fontSize: 16,
    color: '#6b7280',
    marginBottom: 8,
  },
  eventMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  eventDate: {
    fontSize: 14,
    color: '#9ca3af',
  },
  eventPar: {
    fontSize: 14,
    color: '#9ca3af',
    fontWeight: '500',
  },
  teamCard: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 8,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  leadingTeamCard: {
    backgroundColor: '#ecfdf5',
    borderWidth: 2,
    borderColor: '#10b981',
  },
  teamPosition: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f3f4f6',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  positionText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#6b7280',
  },
  leadingPositionText: {
    color: '#10b981',
  },
  teamInfo: {
    flex: 1,
  },
  teamName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 2,
  },
  leadingTeamName: {
    color: '#059669',
  },
  playerNames: {
    fontSize: 13,
    color: '#6b7280',
  },
  scoreContainer: {
    alignItems: 'flex-end',
  },
  scoreToPar: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111827',
  },
  leadingScore: {
    color: '#10b981',
  },
  totalScore: {
    fontSize: 14,
    color: '#9ca3af',
    marginTop: 2,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#6b7280',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emptyText: {
    fontSize: 18,
    color: '#6b7280',
    fontWeight: '500',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#9ca3af',
    textAlign: 'center',
  },
});
