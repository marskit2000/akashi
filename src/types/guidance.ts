export type Answer = {
  id: string;
  sentence: string;
};

export type GuidanceRecord = {
  id: string;
  answerId: string;
  sentence: string;
  /** ISO timestamp of the moment the book was opened. */
  createdAt: string;
};
