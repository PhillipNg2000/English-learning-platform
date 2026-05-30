import {
    createContext,
    useContext,
    useEffect,
    useState,
} from "react";

import {
    jwtDecode,
} from "jwt-decode";

type User = {
    userId: string;
    role: string;
    name?: string;
    avatar?: string;
};

type AuthContextType = {
    user: User | null;

    login: (token: string) => void;
    logout: () => void;
};

const AuthContext =
    createContext<AuthContextType>(
        {} as AuthContextType
    );

export const AuthProvider = ({
    children,
}: {
    children:
    React.ReactNode;
}) => {

    const [user, setUser] =
        useState<User | null>(
            null
        );

    useEffect(() => {

        const token =
            localStorage.getItem(
                "token"
            );

        if (token) {

            try {

                const decoded =
                    jwtDecode<User>(
                        token
                    );

                setUser(decoded);

            } catch (err) {

                console.log(err);

                localStorage.removeItem(
                    "token"
                );
            }
        }
    }, []);

    const logout = () => {

        localStorage.removeItem(
            "token"
        );

        setUser(null);

        window.location.href =
            "/login";
    };

    const login = (token: string) => {
        localStorage.setItem("token", token);
        try {
            const decoded = jwtDecode<User>(token);
            setUser(decoded);
        } catch (err) {
            console.log(err);
        }
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                login,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth =
    () =>
        useContext(
            AuthContext
        );