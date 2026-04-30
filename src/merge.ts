function mergeTwoAscending(leftArray: number[], rightArray: number[]): number[] {
  const mergedResult: number[] = [];
  let leftIndex = 0;
  let rightIndex = 0;

  while (leftIndex < leftArray.length && rightIndex < rightArray.length) {
    if (leftArray[leftIndex] <= rightArray[rightIndex]) {
      mergedResult.push(leftArray[leftIndex]);
      leftIndex++;
    } else {
      mergedResult.push(rightArray[rightIndex]);
      rightIndex++;
    }
  }

  while (leftIndex < leftArray.length) {
    mergedResult.push(leftArray[leftIndex]);
    leftIndex++;
  }
  while (rightIndex < rightArray.length) {
    mergedResult.push(rightArray[rightIndex]);
    rightIndex++;
  }

  return mergedResult;
}

function descendingToAscending(descendingArray: number[]): number[] {
  const ascendingResult: number[] = [];
  for (let index = descendingArray.length - 1; index >= 0; index--) {
    ascendingResult.push(descendingArray[index]);
  }
  return ascendingResult;
}

export function merge(
  ascendingCollection1: number[],
  descendingCollection: number[],
  ascendingCollection2: number[]
): number[] {
  const convertedToAscending = descendingToAscending(descendingCollection);

  const mergedAscendingPair = mergeTwoAscending(ascendingCollection1, ascendingCollection2);

  return mergeTwoAscending(mergedAscendingPair, convertedToAscending);
}