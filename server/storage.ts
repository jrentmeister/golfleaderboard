import { db } from "./db";
import {
  events,
  teams,
  golfCourses,
  type Event,
  type Team,
  type GolfCourse,
  type InsertEvent,
  type InsertTeam,
  type InsertGolfCourse
} from "@shared/schema";
import { eq, desc, sql, asc } from "drizzle-orm";

export interface IStorage {
  // Events
  createEvent(event: InsertEvent): Promise<Event>;
  getEvent(id: string): Promise<Event | undefined>;
  getActiveEvent(): Promise<Event | undefined>;
  getAllEvents(): Promise<Event[]>;

  // Teams
  createTeam(team: InsertTeam): Promise<Team>;
  getTeam(id: string): Promise<Team | undefined>;
  getTeamsByEvent(eventId: string): Promise<Team[]>;
  updateTeamScore(id: string, score: number): Promise<Team | undefined>;

  // Golf Courses
  getAllGolfCourses(): Promise<GolfCourse[]>;
  getGolfCourse(id: string): Promise<GolfCourse | undefined>;
  createGolfCourse(course: InsertGolfCourse): Promise<GolfCourse>;
}

export class DbStorage implements IStorage {
  async createEvent(insertEvent: InsertEvent): Promise<Event> {
    const [event] = await db.insert(events).values(insertEvent).returning();
    return event;
  }

  async getEvent(id: string): Promise<Event | undefined> {
    const [event] = await db.select().from(events).where(eq(events.id, id));
    return event;
  }

  async getActiveEvent(): Promise<Event | undefined> {
    const [event] = await db
      .select()
      .from(events)
      .where(eq(events.isActive, true))
      .orderBy(desc(events.createdAt))
      .limit(1);
    return event;
  }

  async getAllEvents(): Promise<Event[]> {
    return await db.select().from(events).orderBy(desc(events.createdAt));
  }

  async createTeam(insertTeam: InsertTeam): Promise<Team> {
    const [team] = await db.insert(teams).values(insertTeam).returning();
    return team;
  }

  async getTeam(id: string): Promise<Team | undefined> {
    const [team] = await db.select().from(teams).where(eq(teams.id, id));
    return team;
  }

  async getTeamsByEvent(eventId: string): Promise<Team[]> {
    const allTeams = await db
      .select()
      .from(teams)
      .where(eq(teams.eventId, eventId));
    
    // Sort: scored teams (by score asc) first, then unscored teams (by name)
    return allTeams.sort((a, b) => {
      // Teams with score 0 (not yet scored) go to the bottom
      if (a.currentScore === 0 && b.currentScore !== 0) return 1;
      if (a.currentScore !== 0 && b.currentScore === 0) return -1;
      
      // Both scored or both unscored - sort by score (lowest first)
      if (a.currentScore !== b.currentScore) {
        return a.currentScore - b.currentScore;
      }
      
      // Same score - sort by name
      return a.name.localeCompare(b.name);
    });
  }

  async updateTeamScore(id: string, score: number): Promise<Team | undefined> {
    const [team] = await db
      .update(teams)
      .set({
        currentScore: score,
        updatedAt: sql`NOW()`
      })
      .where(eq(teams.id, id))
      .returning();
    return team;
  }

  // Golf Courses
  async getAllGolfCourses(): Promise<GolfCourse[]> {
    return await db.select().from(golfCourses).orderBy(asc(golfCourses.name));
  }

  async getGolfCourse(id: string): Promise<GolfCourse | undefined> {
    const [course] = await db.select().from(golfCourses).where(eq(golfCourses.id, id));
    return course;
  }

  async createGolfCourse(insertCourse: InsertGolfCourse): Promise<GolfCourse> {
    const [course] = await db.insert(golfCourses).values(insertCourse).returning();
    return course;
  }
}

export const storage = new DbStorage();
