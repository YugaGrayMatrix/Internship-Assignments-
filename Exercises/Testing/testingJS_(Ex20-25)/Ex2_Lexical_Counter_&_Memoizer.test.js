import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { counter, myCounter, myCounter2 } from "../../Js/Ex2_Lexical_Counter_&_Memoizer/closures.js";
import { a, hoistMe } from "../../Js/Ex2_Lexical_Counter_&_Memoizer/hoisting.js";
import { a as scopeA, b, printUser, runApp, user } from "../../Js/Ex2_Lexical_Counter_&_Memoizer/scoping.js";

describe("Exported exercises tested from testing/ folder", () => {
  let logSpy;

  beforeEach(() => {
    logSpy = vi.spyOn(console, "log").mockImplementation(() => {});
  });

  afterEach(() => {
    logSpy.mockRestore();
  });

  describe("closures_2.js exports", () => {
    it("exports counter factory and independent closure instances", () => {
      expect(typeof counter).toBe("function");
      expect(typeof myCounter).toBe("function");
      expect(typeof myCounter2).toBe("function");

      // Calling `counter()` creates a fresh closure starting at 1
      const freshCounter = counter();
      expect(freshCounter()).toBe(1);
      expect(freshCounter()).toBe(2);
    });
  });

  describe("hoisting_2.js exports", () => {
    it("exports final value of a and the hoistMe function", () => {
      expect(a).toBe(7);
      expect(typeof hoistMe).toBe("function");
      expect(hoistMe.name).toBe("hoistMe");
    });
  });

  describe("scoping_2.js exports", () => {
    it("exports user, b, and scoping functions", () => {
      expect(user).toBe("Global Alice");
      expect(b).toBe(20);
      expect(typeof printUser).toBe("function");
      expect(typeof runApp).toBe("function");
      expect(typeof scopeA).toBe("function");

      printUser();
      expect(logSpy).toHaveBeenCalledWith("Global Alice");
    });
  });
});
