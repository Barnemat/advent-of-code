import { INPUT_1 } from "@/src/1/input";
import { product } from "@/src/utils/product";

const run = (input: string): void => {
  const nums = input.split("\n").map((line) => parseInt(line, 10));

  const counts: Record<number, number> = {};

  for (const num of nums) {
    counts[num] ??= 0;
    counts[num]++;
  }

  const res = product(
    ...Object.entries(counts)
      .sort((key, num) => key[1] - num[1])
      .slice(0, 3)
      .map(([key]) => key),
  );

  console.log(res);
};

run(INPUT_1);
