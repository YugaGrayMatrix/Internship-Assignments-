import { describe, expect, it } from "vitest";
import {
  arrValue,
  boolean,
  chainedComparisonResult,
  floatValue,
  funcName,
  looseEqualityResult,
  newValue,
  nullUndefinedLooseResult,
  nullValue,
  num,
  numberValue,
  objValue,
  str,
  strictEqualityResult,
  string,
  symbol1,
  symbol2,
} from "../../Js/Ex1_Strict_Type_Coercer_&_Validator/code.js";

describe("Testing Ex1_Strict_Type_Coercer_&_Validator.js code", () => {
  it("validates primitive and non-primitive values and their typeof results", () => {
    expect(numberValue).toBe(42);
    expect(typeof numberValue).toBe("number");

    expect(floatValue).toBe(3.14);
    expect(typeof floatValue).toBe("number");

    expect(boolean).toBe(true);
    expect(typeof boolean).toBe("boolean");

    expect(string).toBe("Hello, World!");
    expect(typeof string).toBe("string");

    expect(newValue).toBeUndefined();
    expect(typeof newValue).toBe("undefined");

    expect(nullValue).toBeNull();
    expect(typeof nullValue).toBe("object");
  });

  it("validates Symbol uniqueness and shared description", () => {
    expect(typeof symbol1).toBe("symbol");
    expect(typeof symbol2).toBe("symbol");
    expect(symbol1).not.toBe(symbol2);
    expect(symbol1.description).toBe(symbol2.description);
  });

  it("validates non-primitive values and types", () => {
    expect(objValue).toEqual({ name: "Amit", age: 25 });
    expect(typeof objValue).toBe("object");

    expect(arrValue).toEqual([1, 2, 3, 4, 5]);
    expect(typeof arrValue).toBe("object");
    expect(Array.isArray(arrValue)).toBe(true);

    expect(typeof funcName).toBe("function");
    expect(funcName()).toBeUndefined();
  });

  it("validates coercion and comparison expressions", () => {
    expect(num).toBe(42);
    expect(str).toBe("42");
    expect(strictEqualityResult).toBe(true);
    expect(looseEqualityResult).toBe(true);
    expect(nullUndefinedLooseResult).toBe(true);
    expect(chainedComparisonResult).toBe(false);
  });
});