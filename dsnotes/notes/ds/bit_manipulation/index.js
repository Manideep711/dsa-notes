import { bitBasicsTab } from "./concept/basics";
import { bitPatternsTab } from "./concept/patterns";

export const BIT_DS = {
  id: "bitManipulation",
  label: "Bit Manipulation",
  abbr: "Bit",
  description: "Binary & Two's Complement, bitwise operators, bit tricks (n & (n-1)), XOR cancellation, and Bitmask subsets.",
  tabs: [
    bitBasicsTab,
    bitPatternsTab,
  ],
};
