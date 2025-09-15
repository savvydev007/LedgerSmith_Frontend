export type TApplicationStatus =
  | "NOT_STARTED"
  | "IN_PROGRESS"
  | "READY_FOR_SIGNING"
  | "SIGNED"
  | "SUBMITTED";

export interface IResponse {
  id: number;
  title?: string;
}

export interface TResponse {
  question_id: string;
  title: string;
  response?: IResponse;
}

export interface TApplication {
  id: string;
  status: TApplicationStatus;
  current_step: string;
  responses: TResponse[];
  signature: string;
  submitted_at: string;
  created_at: string;
}
