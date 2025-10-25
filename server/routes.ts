import type { Express } from "express";
import { createServer, type Server } from "http";
import { Server as SocketServer } from "socket.io";
import { storage } from "./storage";
import { insertEventSchema, insertTeamSchema, insertGolfCourseSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  const httpServer = createServer(app);
  const io = new SocketServer(httpServer, {
    cors: {
      origin: "*",
    },
  });

  // WebSocket connection handling
  io.on("connection", (socket) => {
    console.log("Client connected:", socket.id);

    socket.on("join-event", (eventId: string) => {
      socket.join(`event-${eventId}`);
      console.log(`Client ${socket.id} joined event ${eventId}`);
    });

    socket.on("disconnect", () => {
      console.log("Client disconnected:", socket.id);
    });
  });

  // Create new event
  app.post("/api/events", async (req, res) => {
    try {
      const eventData = insertEventSchema.parse(req.body);
      const event = await storage.createEvent(eventData);
      res.json(event);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: error.errors });
      } else {
        res.status(500).json({ error: "Failed to create event" });
      }
    }
  });

  // Get active event
  app.get("/api/events/active", async (req, res) => {
    try {
      const event = await storage.getActiveEvent();
      if (!event) {
        res.status(404).json({ error: "No active event found" });
        return;
      }
      res.json(event);
    } catch (error) {
      res.status(500).json({ error: "Failed to get active event" });
    }
  });

  // Get all events
  app.get("/api/events", async (req, res) => {
    try {
      const events = await storage.getAllEvents();
      res.json(events);
    } catch (error) {
      res.status(500).json({ error: "Failed to get events" });
    }
  });

  // Get event by ID
  app.get("/api/events/:id", async (req, res) => {
    try {
      const event = await storage.getEvent(req.params.id);
      if (!event) {
        res.status(404).json({ error: "Event not found" });
        return;
      }
      res.json(event);
    } catch (error) {
      res.status(500).json({ error: "Failed to get event" });
    }
  });

  // Create team for event
  app.post("/api/teams", async (req, res) => {
    try {
      const teamData = insertTeamSchema.parse(req.body);
      const team = await storage.createTeam(teamData);
      
      // Broadcast new team to all clients watching this event
      io.to(`event-${team.eventId}`).emit("team-added", team);
      
      res.json(team);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: error.errors });
      } else {
        res.status(500).json({ error: "Failed to create team" });
      }
    }
  });

  // Get teams for event
  app.get("/api/events/:eventId/teams", async (req, res) => {
    try {
      const teams = await storage.getTeamsByEvent(req.params.eventId);
      res.json(teams);
    } catch (error) {
      res.status(500).json({ error: "Failed to get teams" });
    }
  });

  // Update team score
  app.patch("/api/teams/:id/score", async (req, res) => {
    try {
      const { score } = req.body;
      if (typeof score !== "number") {
        res.status(400).json({ error: "Score must be a number" });
        return;
      }

      const team = await storage.updateTeamScore(req.params.id, score);
      if (!team) {
        res.status(404).json({ error: "Team not found" });
        return;
      }

      // Broadcast score update to all clients watching this event
      io.to(`event-${team.eventId}`).emit("score-updated", team);

      res.json(team);
    } catch (error) {
      res.status(500).json({ error: "Failed to update score" });
    }
  });

  // Get all golf courses
  app.get("/api/golf-courses", async (req, res) => {
    try {
      const courses = await storage.getAllGolfCourses();
      res.json(courses);
    } catch (error) {
      res.status(500).json({ error: "Failed to get golf courses" });
    }
  });

  // Get golf course by ID
  app.get("/api/golf-courses/:id", async (req, res) => {
    try {
      const course = await storage.getGolfCourse(req.params.id);
      if (!course) {
        res.status(404).json({ error: "Golf course not found" });
        return;
      }
      res.json(course);
    } catch (error) {
      res.status(500).json({ error: "Failed to get golf course" });
    }
  });

  // Create new golf course
  app.post("/api/golf-courses", async (req, res) => {
    try {
      const courseData = insertGolfCourseSchema.parse(req.body);
      const course = await storage.createGolfCourse(courseData);
      res.json(course);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: error.errors });
      } else {
        res.status(500).json({ error: "Failed to create golf course" });
      }
    }
  });

  return httpServer;
}
