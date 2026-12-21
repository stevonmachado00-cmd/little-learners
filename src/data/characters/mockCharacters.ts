import { CharacterCategory } from "@/types";

export const CATEGORY_META: Record<
  CharacterCategory,
  { title: string; subtitle: string }
> = {
  capital: {
    title: "Capital Letters",
    subtitle: "Let's learn A to Z!",
  },
  small: {
    title: "Small Letters",
    subtitle: "Let's learn a to z!",
  },
  number: {
    title: "Numbers",
    subtitle: "Let's learn 0 to 9!",
  },
};
