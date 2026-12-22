export type HomeworkAnswerInput = {
  studentName: string;
  lessonId: string;
  writing: string;
  ownerUid: string;
  testDone?: boolean;
  quizDone?: boolean;
  quizScore?: number;
};
