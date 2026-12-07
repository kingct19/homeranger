const SILENT_H = /^h(?:our|onest|onou?r|eir)/i;
// "u"/"eu" plus a consonant is usually a /j/ sound: "a university", "a euro".
const YOO_SOUND = /^(?:eu|u)[bcdfghjklmnpqrstvwxz]/i;

/** True when the following word starts with a vowel sound ("Austin", "hour"), not merely a vowel letter. */
export function startsWithVowelSound(word: string) {
  const value = word.trim();
  if (!value) return false;
  if (SILENT_H.test(value)) return true;
  if (YOO_SOUND.test(value)) return false;
  return /^[aeiou]/i.test(value);
}

export function indefiniteArticle(word: string): "a" | "an" {
  return startsWithVowelSound(word) ? "an" : "a";
}

export function capitalizedArticle(word: string): "A" | "An" {
  return startsWithVowelSound(word) ? "An" : "A";
}
