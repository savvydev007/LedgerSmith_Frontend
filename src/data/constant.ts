export const SECTION = {
  MORTGAGE: "Mortgage Question",
  SMSF: "SMSF Question",
  FP: "FP Question",
  FINANCE: "Finance Question",
  ESTATE: "Estate Planning",
};

export const ANSWER_YES = 0;
export const ANSWER_NO = 1;
export const ANSWERS_YES_NO = [
  {
    id: ANSWER_YES,
    title: "Yes",
  },
  {
    id: ANSWER_NO,
    title: "No",
  },
];

export const STATUS_DETAILS = {
  NOT_STARTED: {
    description:
      "Take the first step in understanding your financial health. Start answering questions about your mortgage, super, financial planning, and more to get personalized insights and recommendations.",
    actionButton: "Start Application",
  },
  IN_PROGRESS: {
    description:
      "You're making progress! Continue answering the remaining questions and receive expert feedback on your financial situation.",
    actionButton: "Continue Application",
  },
  READY_FOR_SIGNING: {
    description:
      "You've answered all the questions! Review your responses and digitally sign them to move forward with your financial review.",
    actionButton: "Review & Sign",
  },
  SIGNED: {
    description:
      "Your responses are signed, but you haven't submitted your application yet. You can still review, edit, or update your responses and signature. Please note that any changes will remove your signature.",
    actionButton: "Review & Submit",
  },
  SUBMITTED: {
    description:
      "Your application has been submitted! You can view your responses and signature, but no further changes can be made.",
    actionButton: "View Responses",
  },
};
