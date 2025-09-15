import { ReactNode } from "react";
import { PAGE_TYPE, QUESTION_TYPE, TStepType } from "@utils/enums";
import { ANSWERS_YES_NO, SECTION } from "./constant";

export interface IStepData {
  id: string;
  title: string;
  subTitle?: string;
  type: TStepType;
  answers?: {
    id: number;
    title?: string;
  }[];
  response?: {
    id: number;
    title?: string;
  };
  section: string;
  next: { [key: string]: string };
  children?: ReactNode;
}

export const questions: IStepData[] = [
  {
    id: "M0",
    title: "Do you have a Home/Inv. Loan?",
    type: QUESTION_TYPE.MULTIPLE_CHOICE,
    answers: ANSWERS_YES_NO,
    section: SECTION.MORTGAGE,
    next: {
      "1": "M1_0",
      "0": "M2_0",
    },
  },
  {
    id: "M1_0",
    title: "Do you plan to buy a home in the next 5 years?",
    type: QUESTION_TYPE.MULTIPLE_CHOICE,
    answers: ANSWERS_YES_NO,
    section: SECTION.MORTGAGE,
    next: {
      "1": "M1_1",
      "0": "S0",
    },
  },
  {
    id: "M1_1",
    title: "Are you prepared with a deposit?",
    type: QUESTION_TYPE.MULTIPLE_CHOICE,
    answers: ANSWERS_YES_NO,
    section: SECTION.MORTGAGE,
    next: {
      "1": "M1_2",
      "0": "S0",
    },
  },
  {
    id: "M1_2",
    title: "Describe your mortgage objective.",
    type: QUESTION_TYPE.MULTIPLE_CHOICE,
    answers: [
      {
        id: 0,
        title: "Best Interest Rate",
      },
      {
        id: 1,
        title: "Pay off loan faster",
      },
      {
        id: 2,
        title: "Flexible payment option",
      },
      {
        id: 3,
        title: "Use property to purchase more property",
      },
    ],
    section: SECTION.MORTGAGE,
    next: {
      default: "S0",
    },
  },
  {
    id: "M2_0",
    title: "What is your balance?",
    type: QUESTION_TYPE.MULTIPLE_CHOICE,
    answers: [
      {
        id: 0,
        title: "0 - $500K",
      },
      {
        id: 1,
        title: "$500K - $1 million",
      },
      {
        id: 2,
        title: "$1 million - $2.5 million",
      },
      {
        id: 3,
        title: "Over $5 million",
      },
    ],
    section: SECTION.MORTGAGE,
    next: {
      default: "M2_1",
    },
  },
  {
    id: "M2_1",
    title: "What is your current interest rate?",
    type: QUESTION_TYPE.TEXT,
    section: SECTION.MORTGAGE,
    answers: [
      {
        id: 0,
      },
    ],
    next: {
      default: "M2_2",
    },
  },
  {
    id: "M2_2",
    title: "Describe your mortgage objective.",
    type: QUESTION_TYPE.MULTIPLE_CHOICE,
    answers: [
      {
        id: 0,
        title: "Best Interest Rate",
      },
      {
        id: 1,
        title: "Pay off loan faster",
      },
      {
        id: 2,
        title: "Flexible payment option",
      },
      {
        id: 3,
        title: "Use property to purchase more property",
      },
    ],
    section: SECTION.MORTGAGE,
    next: {
      default: "S0",
    },
  },
  {
    id: "S0",
    title: "How much is your Super balance",
    type: QUESTION_TYPE.MULTIPLE_CHOICE,
    answers: [
      {
        id: 0,
        title: "Under $130K",
      },
      {
        id: 1,
        title: "Under $230K",
      },
      {
        id: 2,
        title: "Under $350K",
      },
      {
        id: 3,
        title: "Under $470K",
      },
      {
        id: 4,
        title: "Over $480K",
      },
    ],
    section: SECTION.SMSF,
    next: {
      default: "S1",
    },
  },
  {
    id: "S1",
    title: "Does it meet threshold?",
    type: QUESTION_TYPE.MULTIPLE_CHOICE,
    answers: ANSWERS_YES_NO,
    section: SECTION.SMSF,
    next: {
      "1": "F0",
      "0": "S2",
    },
  },
  {
    id: "S2",
    title: "Do you have a SMSF set up?",
    type: QUESTION_TYPE.MULTIPLE_CHOICE,
    answers: ANSWERS_YES_NO,
    section: SECTION.SMSF,
    next: {
      "1": "S3_1",
      "0": "S3_0",
    },
  },
  {
    id: "S3_0",
    title: "Do you need help with investment strategies?",
    type: QUESTION_TYPE.MULTIPLE_CHOICE,
    answers: ANSWERS_YES_NO,
    section: SECTION.SMSF,
    next: {
      "1": "F0",
      "0": "F0",
    },
  },
  {
    id: "S3_1",
    title:
      "Would you like to talk to our SMSF specialist to see if you benefit from SMSF?",
    type: QUESTION_TYPE.MULTIPLE_CHOICE,
    answers: ANSWERS_YES_NO,
    section: SECTION.SMSF,
    next: {
      "1": "F0",
      "0": "F0",
    },
  },
  {
    id: "F0",
    title: "What kind of lifestyle do you want? [Retirement]",
    type: QUESTION_TYPE.MULTIPLE_CHOICE,
    answers: [
      {
        id: 0,
        title: "Basic [$35K annually]",
      },
      {
        id: 1,
        title: "Moderate [$50K annually]",
      },
      {
        id: 2,
        title: "Comfortable [$75K annually]",
      },
      {
        id: 3,
        title: "Lavish [$100K annually]",
      },
    ],
    section: SECTION.FP,
    next: {
      default: "Fi0",
    },
  },
  {
    id: "Fi0",
    title: "Do you own a business?",
    type: QUESTION_TYPE.MULTIPLE_CHOICE,
    answers: ANSWERS_YES_NO,
    section: SECTION.FINANCE,
    next: {
      "1": "Fi1_2",
      "0": "Fi1_0",
    },
  },
  {
    id: "Fi1_0",
    title: "Are you happy with your business cash-flow?",
    type: QUESTION_TYPE.MULTIPLE_CHOICE,
    answers: ANSWERS_YES_NO,
    section: SECTION.FINANCE,
    next: {
      "1": "Fi1_1",
      "0": "E0",
    },
  },
  {
    id: "Fi1_1",
    title: "Plan to buy Commercial property or equipment?",
    type: QUESTION_TYPE.MULTIPLE_CHOICE,
    answers: ANSWERS_YES_NO,
    section: SECTION.FINANCE,
    next: {
      "1": "E0",
      "0": "E0",
    },
  },
  {
    id: "Fi1_2",
    title: "Planning to buy a personal asset?",
    type: QUESTION_TYPE.MULTIPLE_CHOICE,
    answers: ANSWERS_YES_NO,
    section: SECTION.FINANCE,
    next: {
      "1": "E0",
      "0": "E0",
    },
  },
  {
    id: "E0",
    title: "Do you have a will or a last testament in place?",
    type: QUESTION_TYPE.MULTIPLE_CHOICE,
    answers: ANSWERS_YES_NO,
    section: SECTION.ESTATE,
    next: {
      "1": "Summary",
      "0": "E1",
    },
  },
  {
    id: "E1",
    title: "Do you have a Power of Attorney in place?",
    type: QUESTION_TYPE.MULTIPLE_CHOICE,
    answers: ANSWERS_YES_NO,
    section: SECTION.ESTATE,
    next: {
      "1": "Summary",
      "0": "E2",
    },
  },
  {
    id: "E2",
    title: "Would you like to get it reviewed?",
    type: QUESTION_TYPE.MULTIPLE_CHOICE,
    answers: ANSWERS_YES_NO,
    section: SECTION.ESTATE,
    next: {
      "1": "Summary",
      "0": "Summary",
    },
  },
  {
    id: "Summary",
    title: "Review your answers",
    subTitle:
      "Select a question if you need to change the answer. Then, check your answers to the questions that come after the one you changed.",
    type: PAGE_TYPE.SUMMARY,
    section: SECTION.ESTATE,
    next: {
      default: "EndOfForm",
    },
  },
  {
    id: "EndOfForm",
    title: "One Step Closer to Financial Clarity!",
    subTitle:
      "We will send you a quick report of your financial health based on your responses.",
    type: PAGE_TYPE.ENDOFFORM,
    section: SECTION.ESTATE,
    next: {},
  },
];
