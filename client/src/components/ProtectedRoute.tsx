import {
  Navigate,
} from "react-router-dom";

type Props = {
  children: React.ReactNode;
};

const ProtectedRoute = ({
  children,
}: Props) => {
  const token =
    localStorage.getItem(
      "token"
    );

  // NOT LOGGED IN

  if (!token) {
    return (
      <Navigate
        to="/login"
      />
    );
  }

  // LOGGED IN

  return children;
};

export default ProtectedRoute;