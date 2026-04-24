const MOCK_CREDENTIALS = {
  email: 'test@example.com',
  password: 'password123',
};

export const authService = {
  login: async (email: string, password: string): Promise<boolean> => {
    await new Promise<void>(resolve => setTimeout(() => resolve(), 600));
    return (
      email.toLowerCase() === MOCK_CREDENTIALS.email &&
      password === MOCK_CREDENTIALS.password
    );
  },
};
