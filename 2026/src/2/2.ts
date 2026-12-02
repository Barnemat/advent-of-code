import { INPUT_1 } from "@/src/2/input";

const nodes = ["r", "o", "y", "g", "b", "v"] as const;

type Node = (typeof nodes)[number];
type DistanceMatrix = Record<Node, Record<Node, number>>;

const calculateDistanceMatrix = (): DistanceMatrix =>
  nodes.reduce((matrix, fromNode, fromIndex) => {
    matrix[fromNode] = nodes.reduce(
      (distances, toNode, toIndex) => {
        const distance = (toIndex - fromIndex + nodes.length) % nodes.length;
        distances[toNode] = distance !== 0 ? distance : nodes.length;
        return distances;
      },
      {} as Record<Node, number>,
    );
    return matrix;
  }, {} as DistanceMatrix);

const calcTotalDistance = (
  input: string,
  distanceMatrix: DistanceMatrix,
): number => {
  let totalDistance = 0;
  let startNode: Node = "r";
  for (const node of input) {
    const nextNode = node as Node;
    totalDistance += distanceMatrix[startNode][nextNode];
    startNode = nextNode;
  }

  return totalDistance;
};

const rearrangeInput = (
  input: string,
  distanceMatrix: DistanceMatrix,
): string => {
  const inputNodes = input.split("") as Node[];
  const numEach: number[] = [];
  for (const [i, node] of nodes.entries()) {
    numEach[i] = inputNodes.filter((n) => n === node).length;
  }

  let rearranged = "";
  const usedNodes: Node[] = [];
  let startNode: Node | undefined = "r";
  while (startNode) {
    const current: Node = startNode;
    rearranged += current.repeat(numEach[nodes.indexOf(current)]);
    usedNodes.push(current);

    const possibleNext = nodes.filter(
      (n, i) => !usedNodes.includes(n) && numEach[i] > 0,
    );

    const maxDist = Math.max(
      ...possibleNext.map((n) => distanceMatrix[current][n]),
    );

    startNode = possibleNext.find(
      (n) => distanceMatrix[current][n] === maxDist,
    );
  }

  return rearranged;
};

const run = (input: string): void => {
  const distanceMatrix = calculateDistanceMatrix();
  const rearranged = rearrangeInput(input, distanceMatrix);
  console.log(calcTotalDistance(rearranged, distanceMatrix));
};

run(INPUT_1);
