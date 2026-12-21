import { Character, CharacterCategory } from "@/types";
import { LOWERCASE_CHARACTERS } from "@/data/characters/lowercase";
import { NUMBER_CHARACTERS } from "@/data/characters/numbers";
import { UPPERCASE_CHARACTERS } from "@/data/characters/uppercase";

const CHARACTER_MAP: Record<CharacterCategory, Character[]> = {
  capital: UPPERCASE_CHARACTERS,
  small: LOWERCASE_CHARACTERS,
  number: NUMBER_CHARACTERS,
};

export const ALL_CHARACTERS: Character[] = [
  ...UPPERCASE_CHARACTERS,
  ...LOWERCASE_CHARACTERS,
  ...NUMBER_CHARACTERS,
];

export function getCharactersByCategory(
  category: CharacterCategory
): Character[] {
  return CHARACTER_MAP[category];
}

export function getCharacterByCategoryAndId(
  category: CharacterCategory,
  characterId: string
): Character | undefined {
  return CHARACTER_MAP[category].find((char) => char.id === characterId);
}
