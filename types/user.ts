export interface User {
    id: string;
    username: string;
    email: string;
    gender: "man" | "women";
    date_of_birth: string;
}

export interface AuthState {
    user: User | null;
    isAuthenticated: boolean;
    setUser: (user: User | null) => void;
    logout: () => void;
}
