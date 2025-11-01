import { createContext, useContext, ReactNode } from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { loginUser, registerUser, logout, clearError, setCredentials } from '../store/auth/authSlice';
import { User, LoginFormData, RegisterFormData } from '../types';

interface AuthContextType {
    user: User | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    error: string | null;
    login: (data: LoginFormData) => Promise<void>;
    register: (data: RegisterFormData) => Promise<void>;
    logout: () => void;
    clearError: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const dispatch = useAppDispatch();
    const { user, isAuthenticated, isLoading, error } = useAppSelector((state) => state.auth);

    const login = async (data: LoginFormData) => {
        const result = await dispatch(loginUser(data));
        if (loginUser.fulfilled.match(result)) {
            // Success - state is updated by the reducer
        } else {
            throw new Error(result.payload as string);
        }
    };

    const register = async (data: RegisterFormData) => {
        const result = await dispatch(registerUser(data));
        if (registerUser.fulfilled.match(result)) {
            // Success - state is updated by the reducer
        } else {
            throw new Error(result.payload as string);
        }
    };

    const handleLogout = () => {
        dispatch(logout());
    };

    const handleClearError = () => {
        dispatch(clearError());
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                isAuthenticated,
                isLoading,
                error,
                login,
                register,
                logout: handleLogout,
                clearError: handleClearError,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};