export interface RegisterInput {
  email: string;
  fullName: string;
  password: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface User {
  id: string;
  email: string;
  fullName: string;
  plan: "FREE" | "GOLD" | "PLATINUM";
  createdAt: string;
  updatedAt: string;
}
