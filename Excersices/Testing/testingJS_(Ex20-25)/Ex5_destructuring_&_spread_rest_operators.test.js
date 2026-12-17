import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  colors,
  first,
  firstColor,
  firstName,
  fourth,
  location,
  name,
  role,
  second,
  secondColor,
  third,
  thirdColor,
  user,
} from "../../Js/Ex5_destructuring_&_spread_rest_operators/destructuring.js";
import {
  baseCart,
  fullCart,
  head,
  nums,
  order,
  orderDetails,
  tail,
  total,
  updatedUser,
  user as spreadUser,
} from "../../Js/Ex5_destructuring_&_spread_rest_operators/spread_&_rest_operator.js";

describe("Destructuring, Spread, and Rest test suite", () => {
  let logSpy;

  beforeEach(() => {
    logSpy = vi.spyOn(console, "log").mockImplementation(() => {});
  });

  afterEach(() => {
    logSpy.mockRestore();
  });

  describe("destructuring.js exports", () => {
    it("verifies array destructuring, skipped items, and default values", () => {
      expect(colors).toEqual(["red", "green", "blue"]);
      expect(first).toBe("red");
      expect(second).toBe("green");
      expect(third).toBe("blue");

      expect(firstColor).toBe("red");
      expect(secondColor).toBe("green");
      expect(thirdColor).toBe("blue");
      expect(fourth).toBe("yellow");
      expect(colors).toHaveLength(3);
    });

    it("verifies object destructuring, defaults, and property renaming", () => {
      expect(user).toEqual({
        firstName: "Yug",
        location: "Thane",
      });
      expect(firstName).toBe("Yug");
      expect(location).toBe("Thane");
      expect(role).toBe("Developer");
      expect(name).toBe("Yug");
    });
  });

  describe("spread_&_rest_operator.js exports", () => {
    it("verifies spread operator with arrays, objects, and Math.max", () => {
      expect(baseCart).toEqual(["Shoes", "T-Shirt"]);
      expect(fullCart).toEqual(["Cap", "Shoes", "T-Shirt"]);

      expect(spreadUser).toEqual({
        firstName: "Yug",
        location: "Thane",
      });
      expect(updatedUser).toEqual({
        firstName: "Yug",
        location: "Mumbai",
      });

      expect(nums).toEqual([10, 20, 30]);
      expect(Math.max(...nums)).toBe(30);
    });

    it("verifies rest syntax in array and object destructuring", () => {
      expect(head).toBe(1);
      expect(tail).toEqual([2, 3, 4]);

      expect(order).toEqual({
        id: 101,
        total: 1499,
        paid: true,
        currency: "INR",
      });
      expect(total).toBe(1499);
      expect(orderDetails).toEqual({
        id: 101,
        paid: true,
        currency: "INR",
      });
    });
  });
});
