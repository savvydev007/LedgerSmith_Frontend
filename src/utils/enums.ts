export enum QUESTION_TYPE {
  MULTIPLE_CHOICE = "multiple_choice",
  TEXT = "text",
}

export enum PAGE_TYPE {
  SUMMARY = "summary",
  ENDOFFORM = "endofform",
}

export type TStepType = QUESTION_TYPE | PAGE_TYPE;

export const isEnum = (enm: object, value: string): boolean =>
  Object.values(enm).includes(value);
