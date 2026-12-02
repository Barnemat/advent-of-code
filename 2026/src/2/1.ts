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

const run = (input: string): void => {
  const distanceMatrix = calculateDistanceMatrix();

  let totalDistance = 0;
  let startNode: Node = "r";
  for (const node of input) {
    const nextNode = node as Node;
    totalDistance += distanceMatrix[startNode][nextNode];
    startNode = nextNode;
  }

  console.log(totalDistance);
};

run(INPUT_1);
