import { describe, expect, it } from "vitest";
import { createUser } from "../src/users";
describe("user related fns", () => {
  it("should return a well formed user", () => {
    const newUser = createUser({
      avatar: "image.jpeg",
      email: "example@example.com",
      name: "example name",
    });
   expect(newUser).toEqual({
  id: 1,
  name: "example name",
  avatar: "image.jpeg",
  email: "example@example.com",
  address: {
    city: null,
    country: null,
  },
  skills: [],
});
  });
  it("check for object formatting", () => {
    const newUser = createUser({
      avatar: "image.jpeg",
      email: "example@example.com",
      name: "example name",
    });
    expect(newUser).toMatchObject({
      avatar: "image.jpeg",
      email: "example@example.com",
      name: "example name",
    });
  });
});