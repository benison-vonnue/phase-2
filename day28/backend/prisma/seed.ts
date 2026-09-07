import { prisma } from "../src/lib/prisma";
import bcrypt from "bcrypt";

async function seed() {
  const passwordHash = await bcrypt.hash("password", 10);

  await prisma.user.createMany({
    data: [
      {
        id: "cce75162-c677-40f0-8a6b-180801bcc0ac",
        username: "rahul_dev",
        email: "rahul@example.com",
        passwordHash,
        name: "Rahul",
      },
      {
        id: "7eeb538a-0fb2-4325-989e-827b53f704b9",
        username: "maria_ui",
        email: "maria@example.com",
        passwordHash,
        name: "Maria",
      },
      {
        id: "2fe888a9-d8c2-4ad6-b3ae-966c0080df1c",
        username: "dev_nikhil",
        email: "nikhil@example.com",
        passwordHash,
        name: "Nikhil",
      },
      {
        id: "064d800a-9f65-4f40-b992-5fe6899dc7b9",
        username: "alex_codes",
        email: "alex@example.com",
        passwordHash,
        name: "Alex",
      },
      {
        id: "70144569-b108-4421-8e67-878efd7dc795",
        username: "design_pro",
        email: "abin@example.com",
        passwordHash,
        name: "Abin",
      },
      {
        id: "88845e8e-229e-47f9-98f1-693a21efaf1f",
        username: "sarah_dev",
        email: "sarah@example.com",
        passwordHash,
        name: "Sarah",
      },
      {
        id: "7e6ec61b-eb7a-45df-bd3e-3dd745df8f6e",
        username: "ops_guru",
        email: "techguru@example.com",
        passwordHash,
        name: "Technical Guruji",
      },
      {
        id: "c5e99cec-9aaf-405b-9381-fe7207480afd",
        username: "elena_m",
        email: "elena@example.com",
        passwordHash,
        name: "Elena M",
      },
      {
        id: "8ced8a27-3997-44d4-b886-bcfc5625f76f",
        username: "arjun73",
        email: "arjun@example.com",
        passwordHash,
        name: "Arjun",
      },
      {
        id: "9c4af0f1-2fd0-4fed-9810-a3aa9e966ef0",
        username: "benison_24",
        email: "benison@example.com",
        passwordHash,
        name: "Benison Abraham",
      },
    ],
  });

  await prisma.project.createMany({
    data: [
      {
        title: "Alpha Dashboard",
        description: "Real-time analytics dashboard for user metrics",
        status: "active",
        date: new Date("2026-01-16"),
        progress: 60,
        tags: ["alpha"],
      },
      {
        title: "Beta Dashboard",
        description:
          "iOS and Android Client for seamless on-the-go communication",
        status: "active",
        date: new Date("2026-02-12"),
        progress: 45,
        tags: ["beta", "mobile"],
      },
      {
        title: "Gamma API Gateway",
        description:
          "High-throughput microservices router and authentication layer",
        status: "completed",
        date: new Date("2026-03-05"),
        progress: 100,
        tags: ["gamma", "backend"],
      },
      {
        title: "Delta Dashboard",
        description: "Data warehousing pipeline and predictive modeline engine",
        status: "active",
        date: new Date("2026-04-28"),
        progress: 15,
        tags: ["delta", "data"],
      },
      {
        title: "Epsilon Security",
        description:
          "End-to-end encryption compliance and automated vulneratbility patching",
        status: "active",
        date: new Date("2026-05-19"),
        progress: 80,
        tags: ["epsilon", "security"],
      },
    ],
  });

  await prisma.issue.createMany({
    data: [
      {
        id: "4ea804a5-9097-4f6c-9578-6b3ea72df55d",
        title:
          "Memory leak in dashboard charts during rapid date range switching",
        tags: ["bug", "frontend", "high-priority"],
        createdAt: new Date("2026-08-25T23:30:00.00"),
        dueDate: new Date("2026-08-29T18:00:00.00"),
        createdByUserId: "8ced8a27-3997-44d4-b886-bcfc5625f76f",
        priority: "low",
        status: "open",
      },

      {
        id: "9b1c2d3e-4f5a-6b7c-8d9e-0f1a2b3c4d5e",
        title: "Implement OAuth2 provider support for GitHub and Google logins",
        tags: ["feature", "auth", "security"],
        createdAt: new Date("2026-08-24T12:30:00.00"),
        dueDate: new Date("2026-09-04T18:00:00.00"),
        createdByUserId: "88845e8e-229e-47f9-98f1-693a21efaf1f",
        priority: "medium",
        status: "open",
      },
      {
        id: "1a2b3c4d-5e6f-7a8b-9c0d-1e2f3a4b5c6d",
        title: "Database connection pool exhaustion under peak load tests",
        tags: ["bug", "backend", "critical"],
        createdAt: new Date("2026-08-26T11:30:00.00"),
        dueDate: new Date("2026-08-28T17:00:00.00"),
        createdByUserId: "7e6ec61b-eb7a-45df-bd3e-3dd745df8f6e",
        priority: "high",
        status: "open",
      },
      {
        id: "8f7e6d5c-4b3a-2f1e-0d9c-8b7a6f5e4d3c",
        title: "Update API endpoint documentation for project status updates",
        tags: ["documentation", "low-priority"],
        createdAt: new Date("2026-08-21T10:30:00.00"),
        dueDate: new Date("2026-09-08T18:00:00.00"),
        createdByUserId: "c5e99cec-9aaf-405b-9381-fe7207480afd",
        priority: "low",
        status: "open",
      },
      {
        id: "5c6d7e8f-9a0b-1c2d-3e4f-5a6b7c8d9e0f",
        title:
          "Mobile responsive layouts breaking on iPhone SE screen dimensions",
        tags: ["bug", "ui/ux", "css"],
        createdAt: new Date("2026-08-25T16:30:00.00"),
        dueDate: new Date("2026-08-21T18:00:00.00"),
        createdByUserId: "70144569-b108-4421-8e67-878efd7dc795",
        priority: "medium",
        status: "open",
      },

      // Completed issues
      {
        id: "a17f42c1-3b8d-4e92-91f7-2c6a8d5e0b14",
        title: "Fix incorrect timezone conversion in activity timestamps",
        tags: ["bug", "frontend", "datetime"],
        createdAt: new Date("2026-08-20T09:15:00.00"),
        dueDate: new Date("2026-08-22T18:00:00.00"),
        createdByUserId: "cce75162-c677-40f0-8a6b-180801bcc0ac",
        priority: "medium",
        status: "resolved",
      },
      {
        id: "b28e53d2-4c9e-5fa3-a2g8-3d7b9e6f1c25",
        title: "Add keyboard shortcuts for navigating between issues",
        tags: ["feature", "accessibility", "frontend"],
        createdAt: new Date("2026-08-19T14:20:00.00"),
        dueDate: new Date("2026-08-26T18:00:00.00"),
        createdByUserId: "7eeb538a-0fb2-4325-989e-827b53f704b9",
        priority: "low",
        status: "resolved",
      },
      {
        id: "c39f64e3-5d0f-6ab4-b3h9-4e8c0f7a2d36",
        title: "Prevent duplicate notifications when issue status changes",
        tags: ["bug", "backend", "notifications"],
        createdAt: new Date("2026-08-18T11:45:00.00"),
        dueDate: new Date("2026-08-21T17:00:00.00"),
        createdByUserId: "2fe888a9-d8c2-4ad6-b3ae-966c0080df1c",
        priority: "high",
        status: "resolved",
      },
      {
        id: "d40a75f4-6e1a-7bc5-c4i0-5f9d1a8b3e47",
        title: "Improve loading state for the issues dashboard",
        tags: ["improvement", "frontend", "ui/ux"],
        createdAt: new Date("2026-08-17T08:30:00.00"),
        dueDate: new Date("2026-08-20T18:00:00.00"),
        createdByUserId: "064d800a-9f65-4f40-b992-5fe6899dc7b9",
        priority: "medium",
        status: "resolved",
      },
      {
        id: "e51b86a5-7f2b-8cd6-d5j1-6g0e2b9c4f58",
        title: "Fix issue labels overflowing on narrow screens",
        tags: ["bug", "css", "responsive"],
        createdAt: new Date("2026-08-16T16:10:00.00"),
        dueDate: new Date("2026-08-19T18:00:00.00"),
        createdByUserId: "70144569-b108-4421-8e67-878efd7dc795",
        priority: "low",
        status: "resolved",
      },
      {
        id: "f62c97b6-8a3c-9de7-e6k2-7h1f3c0d5a69",
        title: "Add confirmation dialog before deleting an issue",
        tags: ["feature", "frontend", "ux"],
        createdAt: new Date("2026-08-15T13:40:00.00"),
        dueDate: new Date("2026-08-20T18:00:00.00"),
        createdByUserId: "88845e8e-229e-47f9-98f1-693a21efaf1f",
        priority: "medium",
        status: "resolved",
      },
      {
        id: "073da8c7-9b4d-0ef8-f7l3-8i2g4d1e6b70",
        title: "Optimize issue search query for large projects",
        tags: ["performance", "backend", "search"],
        createdAt: new Date("2026-08-14T10:05:00.00"),
        dueDate: new Date("2026-08-18T17:00:00.00"),
        createdByUserId: "7e6ec61b-eb7a-45df-bd3e-3dd745df8f6e",
        priority: "high",
        status: "resolved",
      },
      {
        id: "184eb9d8-0c5e-1fa9-a8m4-9j3h5e2f7c81",
        title: "Add empty state when a project has no issues",
        tags: ["frontend", "ui/ux", "improvement"],
        createdAt: new Date("2026-08-13T15:25:00.00"),
        dueDate: new Date("2026-08-17T18:00:00.00"),
        createdByUserId: "c5e99cec-9aaf-405b-9381-fe7207480afd",
        priority: "low",
        status: "resolved",
      },
      {
        id: "295fc0e9-1d6f-2gb0-b9n5-0k4i6f3g8d92",
        title:
          "Fix issue creation form retaining stale values after submission",
        tags: ["bug", "frontend", "forms"],
        createdAt: new Date("2026-08-12T12:50:00.00"),
        dueDate: new Date("2026-08-15T18:00:00.00"),
        createdByUserId: "8ced8a27-3997-44d4-b886-bcfc5625f76f",
        priority: "medium",
        status: "resolved",
      },
      {
        id: "3a60d1fa-2e7a-3hc1-c0o6-1l5j7g4h9e03",
        title: "Add pagination to project activity history",
        tags: ["feature", "backend", "performance"],
        createdAt: new Date("2026-08-10T09:35:00.00"),
        dueDate: new Date("2026-08-14T18:00:00.00"),
        createdByUserId: "cce75162-c677-40f0-8a6b-180801bcc0ac",
        priority: "medium",
        status: "resolved",
      },
    ],
  });
}

seed();
