/** "1 monthly deposit", "10 monthly deposits" */
export const formatDeposits = (count: number): string =>
  `${count} monthly ${count === 1 ? 'deposit' : 'deposits'}`
