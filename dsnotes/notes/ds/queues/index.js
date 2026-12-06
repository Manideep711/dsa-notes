import { queueConceptsTab } from "./concept/concepts";
import { queueDequeTab } from "./concept/deque_patterns";

export const QUEUES_DS = {
  id: "queues",
  label: "Queues",
  abbr: "Q",
  description: "FIFO fundamentals, Circular Queue, Deque, Queue/Stack simulations, and Sliding Window Maximum.",
  tabs: [
    queueConceptsTab,
    queueDequeTab,
  ],
};
