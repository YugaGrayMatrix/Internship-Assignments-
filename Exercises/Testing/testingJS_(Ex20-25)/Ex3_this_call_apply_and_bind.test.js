import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { nameObj, newFunc, PrintName } from "../../Js/Ex3_this_call_apply_and_bind/call_apply_bind.js";
import { test as standaloneTest, user } from "../../Js/Ex3_this_call_apply_and_bind/This.js";

describe("call, apply, bind & `this` exercises", () => {
  let logSpy;

  beforeEach(() => {
    logSpy = vi.spyOn(console, "log").mockImplementation(() => {});
  });

  afterEach(() => {
    logSpy.mockRestore();
  });

  describe("call_apply_bind.js", () => {
    it("exports nameObj, PrintName, and bound newFunc", () => {
      expect(nameObj).toEqual({ name: "Tony" });
      expect(typeof PrintName.sayHi).toBe("function");
      expect(typeof newFunc).toBe("function");
    });

    it("binds `this` to nameObj with argument 26 via newFunc", () => {
      newFunc();
      expect(logSpy).toHaveBeenCalledWith("Tony age is 26");
    });

    it("supports explicit `this` binding with call and apply", () => {
      PrintName.sayHi.call(nameObj, 24);
      expect(logSpy).toHaveBeenCalledWith("Tony age is 24");

      PrintName.sayHi.apply(nameObj, [22]);
      expect(logSpy).toHaveBeenCalledWith("Tony age is 22");
    });
  });

  describe("This.js", () => {
    it("exports user and test, and reflects mutations on user.firstName", () => {
      expect(user.location).toBe("Thane");
      expect(typeof user.welcome).toBe("function");
      expect(typeof standaloneTest).toBe("function");

      user.firstName = "sam";
      user.welcome();
      expect(logSpy).toHaveBeenCalledWith("sam", "Welcome to GrayMatrix");
    });

    it("calls console.log when test() runs", () => {
      standaloneTest();
      expect(logSpy).toHaveBeenCalledTimes(1);
    });
  });
});
