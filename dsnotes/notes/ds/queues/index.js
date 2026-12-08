import { queueConceptsTab } from "./concept/concepts";
import { queueDequeTab } from "./concept/deque_patterns";
import { queueQuestionsTab } from "./questions/iq";
import { queuesPracticeTab } from "./questions/practice";

export const QUEUES_DS = {
  id: "queues",
  label: "Queues",
  abbr: "Q",
  description: "FIFO Queue, Circular Queue, Deque, Sliding Window Maximum, and Interview Questions.",
  tabs: [
    queueConceptsTab,
    queueDequeTab,
    queueQuestionsTab,
    queuesPracticeTab,
  ],
};
