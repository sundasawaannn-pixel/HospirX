import request from "supertest";
import app from "../server.js";

describe("Appointment API", () => {
  let token = "";
  let appointmentId = "";

  beforeAll(async () => {
    const login = await request(app)
      .post("/api/auth/login")
      .send({
        email: "test@example.com",
        password: "123456",
      });

    token = login.body.token;
  });

  it("should create appointment", async () => {
    const res = await request(app)
      .post("/api/appointments")
      .set("Authorization", `Bearer ${token}`)
      .send({
        patientId: "123",
        doctorId: "234",
        hospitalId: "345",
        scheduledAt: new Date(),
      });

    expect(res.statusCode).toBe(201);
    appointmentId = res.body._id;
  });

  it("should get appointments for a user", async () => {
    const res = await request(app)
      .get("/api/appointments/user/123")
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });
});
