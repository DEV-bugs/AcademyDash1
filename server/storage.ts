import { type User, type InsertUser, type Lesson, type InsertLesson, type Activity, type InsertActivity } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, updates: Partial<InsertUser>): Promise<User | undefined>;
  deleteUser(id: string): Promise<boolean>;
  getAllUsers(): Promise<User[]>;
  
  // Lessons
  getLesson(id: string): Promise<Lesson | undefined>;
  createLesson(lesson: InsertLesson): Promise<Lesson>;
  updateLesson(id: string, updates: Partial<InsertLesson>): Promise<Lesson | undefined>;
  deleteLesson(id: string): Promise<boolean>;
  getAllLessons(): Promise<Lesson[]>;
  
  // Activities
  createActivity(activity: InsertActivity): Promise<Activity>;
  getRecentActivities(limit?: number): Promise<Activity[]>;
  
  // Statistics
  getStats(): Promise<{
    totalStudents: number;
    activeLessons: number;
    completionRate: string;
    certificates: number;
  }>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private lessons: Map<string, Lesson>;
  private activities: Map<string, Activity>;

  constructor() {
    this.users = new Map();
    this.lessons = new Map();
    this.activities = new Map();
    
    // Initialize with admin user
    this.initializeData();
  }

  private async initializeData() {
    const adminUser: User = {
      id: randomUUID(),
      username: "admin",
      email: "admin@edumanage.com",
      password: "password123", // In production, this would be hashed
      firstName: "John",
      lastName: "Smith",
      role: "admin",
      isActive: true,
      joinedAt: new Date(),
    };
    this.users.set(adminUser.id, adminUser);

    // Add some sample students and instructors
    const student1: User = {
      id: randomUUID(),
      username: "emily.rodriguez",
      email: "emily.rodriguez@email.com",
      password: "password123",
      firstName: "Emily",
      lastName: "Rodriguez",
      role: "student",
      isActive: true,
      joinedAt: new Date("2024-03-15"),
    };
    this.users.set(student1.id, student1);

    const instructor1: User = {
      id: randomUUID(),
      username: "michael.thompson",
      email: "michael.thompson@email.com",
      password: "password123",
      firstName: "Michael",
      lastName: "Thompson",
      role: "instructor",
      isActive: true,
      joinedAt: new Date("2024-02-28"),
    };
    this.users.set(instructor1.id, instructor1);

    // Add sample lessons
    const lesson1: Lesson = {
      id: randomUUID(),
      title: "React Fundamentals",
      description: "Learn the basics of React including components, props, and state management.",
      category: "Programming",
      duration: 45,
      status: "published",
      enrolledCount: 156,
      rating: "4.8",
      reviewCount: 42,
      instructorId: instructor1.id,
      createdAt: new Date(),
    };
    this.lessons.set(lesson1.id, lesson1);

    const lesson2: Lesson = {
      id: randomUUID(),
      title: "Advanced JavaScript",
      description: "Deep dive into ES6+, async programming, and modern JavaScript patterns.",
      category: "Programming",
      duration: 120,
      status: "draft",
      enrolledCount: 89,
      rating: "4.9",
      reviewCount: 31,
      instructorId: instructor1.id,
      createdAt: new Date(),
    };
    this.lessons.set(lesson2.id, lesson2);

    const lesson3: Lesson = {
      id: randomUUID(),
      title: "Data Science Fundamentals",
      description: "Introduction to data analysis, visualization, and machine learning basics.",
      category: "Data Science",
      duration: 90,
      status: "published",
      enrolledCount: 203,
      rating: "4.7",
      reviewCount: 67,
      instructorId: instructor1.id,
      createdAt: new Date(),
    };
    this.lessons.set(lesson3.id, lesson3);

    // Add sample activities
    const activities = [
      {
        type: "user_registered",
        description: "New student registered: Sarah Johnson",
        userId: student1.id,
        lessonId: null,
      },
      {
        type: "lesson_completed",
        description: "Lesson completed: Introduction to React",
        userId: student1.id,
        lessonId: lesson1.id,
      },
      {
        type: "lesson_published",
        description: "New lesson published: Advanced JavaScript",
        userId: instructor1.id,
        lessonId: lesson2.id,
      },
      {
        type: "certificate_issued",
        description: "Certificate issued to Mike Chen",
        userId: student1.id,
        lessonId: lesson1.id,
      },
    ];

    for (const activity of activities) {
      const newActivity: Activity = {
        id: randomUUID(),
        ...activity,
        createdAt: new Date(Date.now() - Math.random() * 3600000 * 3), // Random time within last 3 hours
      };
      this.activities.set(newActivity.id, newActivity);
    }
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.email === email);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = {
      ...insertUser,
      id,
      role: insertUser.role || "student",
      isActive: insertUser.isActive ?? true,
      joinedAt: new Date(),
    };
    this.users.set(id, user);
    return user;
  }

  async updateUser(id: string, updates: Partial<InsertUser>): Promise<User | undefined> {
    const user = this.users.get(id);
    if (!user) return undefined;
    
    const updatedUser = { ...user, ...updates };
    this.users.set(id, updatedUser);
    return updatedUser;
  }

  async deleteUser(id: string): Promise<boolean> {
    return this.users.delete(id);
  }

  async getAllUsers(): Promise<User[]> {
    return Array.from(this.users.values());
  }

  async getLesson(id: string): Promise<Lesson | undefined> {
    return this.lessons.get(id);
  }

  async createLesson(insertLesson: InsertLesson): Promise<Lesson> {
    const id = randomUUID();
    const lesson: Lesson = {
      ...insertLesson,
      id,
      status: insertLesson.status || "draft",
      instructorId: insertLesson.instructorId || null,
      enrolledCount: 0,
      rating: "0",
      reviewCount: 0,
      createdAt: new Date(),
    };
    this.lessons.set(id, lesson);
    return lesson;
  }

  async updateLesson(id: string, updates: Partial<InsertLesson>): Promise<Lesson | undefined> {
    const lesson = this.lessons.get(id);
    if (!lesson) return undefined;
    
    const updatedLesson = { ...lesson, ...updates };
    this.lessons.set(id, updatedLesson);
    return updatedLesson;
  }

  async deleteLesson(id: string): Promise<boolean> {
    return this.lessons.delete(id);
  }

  async getAllLessons(): Promise<Lesson[]> {
    return Array.from(this.lessons.values());
  }

  async createActivity(insertActivity: InsertActivity): Promise<Activity> {
    const id = randomUUID();
    const activity: Activity = {
      ...insertActivity,
      id,
      userId: insertActivity.userId || null,
      lessonId: insertActivity.lessonId || null,
      createdAt: new Date(),
    };
    this.activities.set(id, activity);
    return activity;
  }

  async getRecentActivities(limit: number = 10): Promise<Activity[]> {
    const activities = Array.from(this.activities.values());
    return activities
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
      .slice(0, limit);
  }

  async getStats(): Promise<{
    totalStudents: number;
    activeLessons: number;
    completionRate: string;
    certificates: number;
  }> {
    const students = Array.from(this.users.values()).filter(user => user.role === "student");
    const publishedLessons = Array.from(this.lessons.values()).filter(lesson => lesson.status === "published");
    const certificates = Array.from(this.activities.values()).filter(activity => activity.type === "certificate_issued");
    
    return {
      totalStudents: students.length,
      activeLessons: publishedLessons.length,
      completionRate: "87.5%",
      certificates: certificates.length,
    };
  }
}

export const storage = new MemStorage();
