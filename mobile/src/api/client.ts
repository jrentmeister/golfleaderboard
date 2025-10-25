import { io, Socket } from 'socket.io-client';
import type { InsertEvent, Event, InsertTeam, Team, GolfCourse, InsertGolfCourse } from '@shared/schema';

// Default to localhost for development
// In production, this should be configured via environment variables
const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:5000';

class ApiClient {
  private socket: Socket | null = null;

  /**
   * Initialize socket connection
   */
  initSocket(): Socket {
    if (!this.socket) {
      this.socket = io(API_BASE_URL, {
        transports: ['websocket'],
        reconnection: true,
        reconnectionDelay: 1000,
        reconnectionDelayMax: 5000,
        reconnectionAttempts: 5,
      });

      this.socket.on('connect', () => {
        console.log('Socket connected:', this.socket?.id);
      });

      this.socket.on('disconnect', () => {
        console.log('Socket disconnected');
      });

      this.socket.on('connect_error', (error) => {
        console.error('Socket connection error:', error);
      });
    }

    return this.socket;
  }

  /**
   * Join a specific event room for real-time updates
   */
  joinEvent(eventId: string): void {
    if (!this.socket) {
      this.initSocket();
    }
    this.socket?.emit('join-event', eventId);
  }

  /**
   * Disconnect socket
   */
  disconnectSocket(): void {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }

  /**
   * Get socket instance (for event listeners)
   */
  getSocket(): Socket | null {
    return this.socket;
  }

  // REST API Methods

  /**
   * Create a new event
   */
  async createEvent(data: InsertEvent): Promise<Event> {
    const response = await fetch(`${API_BASE_URL}/api/events`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to create event');
    }

    return response.json();
  }

  /**
   * Get the currently active event
   */
  async getActiveEvent(): Promise<Event> {
    const response = await fetch(`${API_BASE_URL}/api/events/active`);

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to get active event');
    }

    return response.json();
  }

  /**
   * Get all events
   */
  async getAllEvents(): Promise<Event[]> {
    const response = await fetch(`${API_BASE_URL}/api/events`);

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to get events');
    }

    return response.json();
  }

  /**
   * Get a specific event by ID
   */
  async getEvent(eventId: string): Promise<Event> {
    const response = await fetch(`${API_BASE_URL}/api/events/${eventId}`);

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to get event');
    }

    return response.json();
  }

  /**
   * Create a new team for an event
   */
  async createTeam(data: InsertTeam): Promise<Team> {
    const response = await fetch(`${API_BASE_URL}/api/teams`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to create team');
    }

    return response.json();
  }

  /**
   * Get all teams for a specific event
   */
  async getTeamsByEvent(eventId: string): Promise<Team[]> {
    const response = await fetch(`${API_BASE_URL}/api/events/${eventId}/teams`);

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to get teams');
    }

    return response.json();
  }

  /**
   * Update a team's score
   */
  async updateTeamScore(teamId: string, score: number): Promise<Team> {
    const response = await fetch(`${API_BASE_URL}/api/teams/${teamId}/score`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ score }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to update team score');
    }

    return response.json();
  }

  /**
   * Get all golf courses
   */
  async getAllGolfCourses(): Promise<GolfCourse[]> {
    const response = await fetch(`${API_BASE_URL}/api/golf-courses`);

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to get golf courses');
    }

    return response.json();
  }

  /**
   * Get a specific golf course by ID
   */
  async getGolfCourse(courseId: string): Promise<GolfCourse> {
    const response = await fetch(`${API_BASE_URL}/api/golf-courses/${courseId}`);

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to get golf course');
    }

    return response.json();
  }

  /**
   * Create a new golf course
   */
  async createGolfCourse(data: InsertGolfCourse): Promise<GolfCourse> {
    const response = await fetch(`${API_BASE_URL}/api/golf-courses`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to create golf course');
    }

    return response.json();
  }
}

// Export singleton instance
export const apiClient = new ApiClient();
