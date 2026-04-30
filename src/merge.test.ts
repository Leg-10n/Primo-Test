import { merge } from "./merge";

describe("merge(ascendingCollection1, descendingCollection, ascendingCollection2)", () => {

  test("basic case with all distinct values", () => {
    const ascending1 = [1, 4, 7];       // ascending
    const descending = [9, 6, 3];       // descending
    const ascending2 = [2, 5, 8];       // ascending
    expect(merge(ascending1, descending, ascending2)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
  });

  test("collections with duplicate values", () => {
    const ascending1 = [1, 3, 3];       // ascending
    const descending = [5, 3, 1];       // descending
    const ascending2 = [2, 3, 6];       // ascending
    expect(merge(ascending1, descending, ascending2)).toEqual([1, 1, 2, 3, 3, 3, 3, 5, 6]);
  });

  test("all collections are empty", () => {
    expect(merge([], [], [])).toEqual([]);
  });

  test("one collection is empty", () => {
    const ascending1 = [1, 2, 3];
    const descending: number[] = [];
    const ascending2 = [4, 5, 6];
    expect(merge(ascending1, descending, ascending2)).toEqual([1, 2, 3, 4, 5, 6]);
  });

  test("all collections have one element", () => {
    expect(merge([5], [3], [1])).toEqual([1, 3, 5]);
  });

  test("negative numbers", () => {
    const ascending1 = [-5, -2, 0];     // ascending
    const descending = [4, 1, -3];      // descending
    const ascending2 = [-1, 2, 6];      // ascending
    expect(merge(ascending1, descending, ascending2)).toEqual([-5, -3, -2, -1, 0, 1, 2, 4, 6]);
  });

  test("collections of different lengths", () => {
    const ascending1 = [1, 10];
    const descending = [8, 5, 2];
    const ascending2 = [3, 6, 7, 9];
    expect(merge(ascending1, descending, ascending2)).toEqual([1, 2, 3, 5, 6, 7, 8, 9, 10]);
  });

  test("all same values", () => {
    expect(merge([2, 2], [2, 2], [2, 2])).toEqual([2, 2, 2, 2, 2, 2]);
  });

});