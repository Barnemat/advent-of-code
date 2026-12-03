import { INPUT_1 } from "@/src/3/input";

type Lookup = boolean[][];

const getLookup = (input: string): Lookup => {
  const lookup: Lookup = [];

  for (const line of input.split("\n")) {
    const lineLookup: boolean[] = [];

    for (const char of line) {
      lineLookup.push(char === "#");
    }

    lookup.push(lineLookup);
  }

  return lookup;
};

const findSquarePaths = (
  startI: number,
  startJ: number,
  lookup: Lookup,
): number => {
  let squares = 0;

  for (let i = startI + 1; i < lookup.length; i++) {
    try {
      for (let j = startJ; j < lookup[0].length; j++) {
        if (
          lookup[i][j] &&
          lookup[startI - (j - startJ)][startJ + (i - startI)] &&
          lookup[i - (j - startJ)][j + (i - startI)]
        )
          squares++;
      }
    } catch {
      continue;
    }
  }

  return squares;
};

const run = (input: string): void => {
  const lookup = getLookup(input);

  let totalSquares = 0;
  for (let i = 0; i < lookup.length; i++) {
    for (let j = 0; j < lookup[0].length; j++) {
      if (lookup[i][j]) totalSquares += findSquarePaths(i, j, lookup);
    }
  }

  console.log(totalSquares);
};

run(INPUT_1);
