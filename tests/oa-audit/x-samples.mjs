// Hand-calculated public examples stay fixed across seeds and use fresh arrays.
export function withTransferSamples(papers, seed) {
  void seed;
  const examples = {
    X: [
      [
        { a: [5, -3, -4], b: [8, -2, -6], k: 2, expected: 2 },
        { a: [3, 9, -1, 2], b: [3, 7, -1, 4], k: 0, expected: 1 },
        { a: [-4, 4], b: [-1, -2], k: 1, expected: 0 },
      ],
      [
        { a: [0, 1, 0, 2], b: [1, 3, 2, 3], k: 4, expected: 2 },
        { a: [0, 2, 0, 1, 2], b: [3, 3, 1, 2, 0], k: 4, expected: 1 },
        { a: [0, 1, 2], b: [1, 0, 1], k: 3, expected: 0 },
      ],
    ],
    Y: [
      [
        { a: [4, 1, 4], b: [5, 5, 8], k: 9, expected: 4 },
        { a: [1, -2], b: [-1, 2], k: 0, expected: 0 },
        { a: [7, 3, -2], b: [1, 4, -5], k: 2, expected: 2 },
      ],
      [
        { a: [6, 0, 3], b: [], k: 1, expected: 3 },
        { a: [-5, 8, 5], b: [], k: 2, expected: 2 },
        { a: [4, 9], b: [], k: 2, expected: 0 },
      ],
    ],
  };
  return Object.fromEntries(Object.entries(papers).map(([key, questions]) => [
    key,
    questions.map((question, index) => {
      const samples = examples[key]?.[index];
      return samples ? { ...question, samples } : question;
    }),
  ]));
}
