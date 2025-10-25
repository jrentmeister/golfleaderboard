import type { NativeStackScreenProps } from '@react-navigation/native-stack';

export type RootStackParamList = {
  EventList: undefined;
  EventCreate: undefined;
  EventDetail: { eventId: string };
  ScoreEntry: { eventId: string; teamId: string };
};

export type EventListScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'EventList'
>;

export type EventCreateScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'EventCreate'
>;

export type EventDetailScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'EventDetail'
>;

export type ScoreEntryScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'ScoreEntry'
>;
