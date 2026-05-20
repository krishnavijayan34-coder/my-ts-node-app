type Comment = {
  id: number;
  message: string;
  replies: Comment[];
};

const commentData: Comment = {
  id: 1,
  message: "First Comment",
  replies: [
    {
      id: 2,
      message: "Reply",
      replies: [],
    },
  ],
};

console.log(commentData);