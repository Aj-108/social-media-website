export const reviewReplies = {
  positive:
    '"Thank you for dining with us at The Copper Kettle! We\'re glad you enjoyed our sourdough brunch plates and courtyard ambience. Looking forward to welcoming you back soon."',
  constructive:
    '"Thank you for sharing your honest feedback. We\'re sorry the wait time during peak dinner hours fell short of expectations. Our floor manager has reviewed this with the team, and we\'d love to make your next visit seamless."',
  inquiry:
    '"Hi there! Yes, we offer dedicated outdoor courtyard seating and gluten-free sourdough options daily. Feel free to call us or use our website link to reserve a table."',
} as const;

export type ReviewRepliesKey = keyof typeof reviewReplies;
