import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  arrayAsString,
  arrayLength,
  arrayWithConstructor,
  backendArray,
  concatenatedArray,
  courses,
  forEachSourceArray,
  frontendArray,
  instanceOfArrayCheck,
  isArrayCheck,
  lastItem,
  logArrayItem,
  loopArray,
  modifiableArray,
  numbers,
  pushUnshiftArray,
  resizedArray,
  stringifiableArray,
  techArray,
  typeCheckArray,
  typeofResult,
  visitedItems,
} from "../../Js/Ex4_Array_&_Objects/arr.js";
import {
  mergedObjectWithAssign,
  mergedObjectWithSpread,
  objectForOperations,
  objectFromConstructor,
  objectLiteral,
  objectToMerge,
} from "../../Js/Ex4_Array_&_Objects/obj.js";

describe("arr.js and obj.js test suite", () => {
  let logSpy;

  beforeEach(() => {
    logSpy = vi.spyOn(console, "log").mockImplementation(() => {});
  });

  afterEach(() => {
    logSpy.mockRestore();
  });

  describe("arr.js exports", () => {
    it("verifies array creation, indexing, last item, and element modification", () => {
      expect(numbers).toEqual([2, 4, 8, 12, 16]);
      expect(arrayWithConstructor).toEqual([10, 20, 30]);
      expect(techArray).toEqual(["HTML", "CSS", "JS"]);
      expect(techArray[0]).toBe("HTML");
      expect(techArray[1]).toBe("CSS");
      expect(lastItem).toBe("JS");
      expect(modifiableArray).toEqual(["HTML", "Bootstrap", "JS"]);
    });

    it("verifies push/unshift, initial length, and resizing via array.length", () => {
      expect(pushUnshiftArray).toEqual([
        "Web Development",
        "HTML",
        "CSS",
        "JS",
        "Node.js",
      ]);
      expect(arrayLength).toBe(3);
      expect(resizedArray).toHaveLength(2);
      expect(resizedArray).toEqual(["HTML", "CSS"]);
    });

    it("verifies loops, concatenation, string conversion, and array type checks", () => {
      expect(loopArray).toEqual(["HTML", "CSS", "JS"]);
      expect(forEachSourceArray).toEqual(["HTML", "CSS", "JS"]);
      expect(visitedItems).toEqual(["HTML", "CSS", "JS"]);

      logArrayItem("Vue");
      expect(logSpy).toHaveBeenCalledWith("Vue");

      expect(frontendArray).toEqual(["HTML", "CSS", "JS", "React"]);
      expect(backendArray).toEqual(["Node.js", "Express.js"]);
      expect(concatenatedArray).toEqual([
        "HTML",
        "CSS",
        "JS",
        "React",
        "Node.js",
        "Express.js",
      ]);

      expect(stringifiableArray).toEqual(["HTML", "CSS", "JS"]);
      expect(arrayAsString).toBe("HTML,CSS,JS");

      expect(typeCheckArray).toEqual(["HTML", "CSS", "JS"]);
      expect(typeofResult).toBe("object");

      expect(courses).toEqual(["HTML", "CSS", "Javascript"]);
      expect(isArrayCheck).toBe(true);
      expect(instanceOfArrayCheck).toBe(true);
    });
  });

  describe("obj.js exports", () => {
    it("verifies object literal and new Object() creation", () => {
      expect(objectLiteral).toEqual({
        name: "Sourav",
        age: 23,
        job: "Developer",
      });
      expect(objectFromConstructor).toEqual({
        name: "Sourav",
        age: 23,
        job: "Developer",
      });
    });

    it("verifies object operations, property checks, and merging results", () => {
      const expectedMerged = {
        name: "Ram",
        age: 23,
        phone: 8352303040,
        address: "Mumbai",
      };

      expect(objectToMerge).toEqual({
        phone: 8352303040,
        address: "Mumbai",
      });

      // `Object.assign(objectForOperations, objectToMerge)` mutates `objectForOperations`
      expect(objectForOperations).toEqual(expectedMerged);
      expect(mergedObjectWithAssign).toEqual(expectedMerged);
      expect(mergedObjectWithSpread).toEqual(expectedMerged);
      expect("name" in objectForOperations).toBe(true);
      expect(objectForOperations.hasOwnProperty("address")).toBe(true);
      expect(Object.keys(objectForOperations)).toHaveLength(4);
    });
  });
});
