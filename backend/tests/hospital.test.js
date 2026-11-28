import request from "supertest";
import app from "../server.js";

describe("Hospital API", () => {
  let adminToken = "";
  let hospitalId = "";

  beforeAll(async () => {
    const login = await request(app)
      .post("/api/auth/login")
      .send({
        email: "admin@example.com",
        password: "123456",
      });

    adminToken = login.body.token;
  });

  it("should create hospital", async () => {
    const res = await request(app)
      .post("/api/hospitals")
      .set("Authorization", `Bearer ${adminToken}`)
      .send({
        name: "City Hospital",
        city: "Lahore",
      });

    expect(res.statusCode).toBe(201);
    hospitalId = res.body._id;
  });

  it("should get hospital", async () => {
    const res = await request(app).get(`/api/hospitals/${hospitalId}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.name).toBe("City Hospital");
  });

  it("should list all hospitals", async () => {
    const res = await request(app).get("/api/hospitals");
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });
});
