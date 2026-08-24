import request from "supertest";
import app from "./app";
import prisma from "./database/init";

let id: string = "";
let userToken: string = "";
let assigneeToken: string = "";

afterAll(async () => {
  await prisma.$disconnect();
});

describe("Testing app status", () => {
  test("Testing /health endpoint", async () => {
    const response = await request(app).get("/health");

    expect(response.body.status).toEqual("up");
  });
});

describe("Testing middleware", () => {
  test("Testing auth middleware: requesting create users without token", async () => {
    const response = await request(app).post("/api/auth/users").send({
      email: "aby@example.com",
      password: "some password",
    });

    expect(response.body.message).toBe("authorization failed. token not found");
  });
});

describe("Testing admin endpoints", () => {
  test("Testing create user without login in as admin", async () => {
    const response = await request(app).post("/api/auth/login").send({
      email: "aby@example.com",
      password: "some password",
    });

    assigneeToken = response.body.token;

    const createUserResponse = await request(app)
      .post("/api/auth/users")
      .send({
        name: "some name",
        email: "some email",
        password: "some password",
      })
      .set("Authorization", `Bearer ${assigneeToken}`);

    expect(createUserResponse.statusCode).toBe(403);
    expect(createUserResponse.body.message).toBe("forbidden access");
  });

  test("Testing delete ticket without admin access", async () => {
    const createUserResponse = await request(app)
      .delete("/api/tickets/1")
      .set("Authorization", `Bearer ${assigneeToken}`);

    expect(createUserResponse.statusCode).toBe(403);
    expect(createUserResponse.body.message).toBe("forbidden access");
  });
});

describe("Testing auth routes", () => {
  test("Testing path /login USER", async () => {
    const response = await request(app).post("/api/auth/login").send({
      email: "aby@example.com",
      password: "some password",
    });

    expect("user" in response.body).toBeTruthy();
    expect("token" in response.body).toBeTruthy();

    assigneeToken = response.body.token;
  });
});

describe("Testing server: app.ts happy test endpoints", () => {
  test("Testing path /tickets GET", async () => {
    const response = await request(app)
      .get("/api/tickets")
      .set("Authorization", `Bearer ${assigneeToken}`);
    expect(response.body.payload).toHaveLength(1);
  });

  test("Testing path /tickets POST", async () => {
    const loginResponse = await request(app).post("/api/auth/login").send({
      email: "benison@example.com",
      password: "some password",
    });

    userToken = loginResponse.body.token;

    const responseOne = await request(app)
      .post("/api/tickets")
      .send({
        title: "some title",
        description: "some description",
        priority: "low",
        category_id: 1,
      })
      .set("Authorization", `Bearer ${userToken}`);

    const responseTwo = await request(app)
      .get("/api/tickets")
      .set("Authorization", `Bearer ${userToken}`);

    expect(responseOne.body.message.startsWith("Ticket of id:")).toBeTruthy();

    id =
      responseTwo.body.payload[responseTwo.body.payload.length - 1].ticket_id;

    expect(responseTwo.body.payload).toHaveLength(3);
  });

  test("Testing path /tickets/:id GET", async () => {
    const response = await request(app)
      .get(`/api/tickets/${id}`)
      .set("Authorization", `Bearer ${userToken}`);

    expect(response.body.title).toBe("some title");
  });

  test("Testing path /tickets/:id/assignee PATCH", async () => {
    const loginResponse = await request(app).post("/api/auth/login").send({
      email: "admin@example.com",
      password: "some password",
    });

    const adminToken = loginResponse.body.token;

    const responseOne = await request(app)
      .patch(`/api/tickets/${id}/assignee`)
      .send({ assignee_id: 1 })
      .set("Authorization", `Bearer ${adminToken}`);

    const responseTwo = await request(app)
      .get(`/api/tickets/${id}`)
      .set("Authorization", `Bearer ${userToken}`);

    expect(responseOne.body).toEqual({
      message: `Ticket of id: ${id} was updated`,
    });

    expect(responseTwo.body.assignee_id).toBe(1);
  });

  test("Testing path /tickets/:id/status PATCH", async () => {
    const responseOne = await request(app)
      .patch(`/api/tickets/${id}/status`)
      .send({ status: "complete" })
      .set("Authorization", `Bearer ${assigneeToken}`);

    const responseTwo = await request(app)
      .get(`/api/tickets/${id}`)
      .set("Authorization", `Bearer ${userToken}`);

    expect(responseOne.body).toEqual({
      message: `Ticket of id: ${id} was updated`,
    });

    expect(responseTwo.body.status).toBe("complete");
  });

  test("Testing path /tickets/:id DELETE", async () => {
    const loginResponse = await request(app).post("/api/auth/login").send({
      email: "admin@example.com",
      password: "some password",
    });

    const adminToken = loginResponse.body.token;

    const responseOne = await request(app)
      .delete(`/api/tickets/${id}`)
      .set("Authorization", `Bearer ${adminToken}`);

    const responseTwo = await request(app)
      .get("/api/tickets")
      .set("Authorization", `Bearer ${adminToken}`);

    expect(responseOne.body).toEqual({
      message: `Ticket of id: ${id} was deleted`,
    });

    expect(responseTwo.body.payload).toHaveLength(2);
  });
});

describe("Testing app.ts failure endpoints", () => {
  test("Testing path /tickets POST", async () => {
    const responseOne = await request(app)
      .post("/api/tickets")
      .send({
        title: "some title",
        description: "some description",
        // priority: "low",
        category_id: 1,
      })
      .set("Authorization", `Bearer ${userToken}`);

    const responseTwo = await request(app)
      .get("/api/tickets")
      .set("Authorization", `Bearer ${userToken}`);

    expect(responseOne.body.message).toBe(
      `Field: priority, Message: Invalid option: expected one of "low"|"medium"|"high"`,
    );

    expect(responseTwo.body.payload).toHaveLength(2);
  });

  test("Testing path /tickets POST", async () => {
    const responseOne = await request(app)
      .post("/api/tickets")
      .send({
        title: "some title",
        description: "some description",
        priority: "low",
        category_id: 7,
      })
      .set("Authorization", `Bearer ${userToken}`);

    const responseTwo = await request(app)
      .get("/api/tickets")
      .set("Authorization", `Bearer ${userToken}`);

    expect(responseOne.body.message).toBe("Invalid input");

    expect(responseTwo.body.payload).toHaveLength(2);
  });
  test("Testing path /tickets/:id with non existing id", async () => {
    const responseOne = await request(app)
      .get("/api/tickets/21")
      .set("Authorization", `Bearer ${userToken}`);

    expect(responseOne.body.message).toBe("Page not found");
  });

  test("Testing wrong /tickets with non existing filter params", async () => {
    const responseOne = await request(app)
      .get("/api/tickets?sortField=xyz")
      .set("Authorization", `Bearer ${userToken}`);

    expect(responseOne.body.message).toBe("Enter a valid query params");
  });

  test("Testing path /tickets without valid token", async () => {
    const responseOne = await request(app).get("/api/tickets?sortField=xyz");

    expect(responseOne.body.message).toBe(
      "authorization failed. token not found",
    );

    expect(responseOne.statusCode).toBe(403);
  });
});
