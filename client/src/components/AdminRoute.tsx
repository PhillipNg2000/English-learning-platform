import {
  Navigate,
} from "react-router-dom";

import {
  jwtDecode,
} from "jwt-decode";

type Props = {
  children:
    React.ReactNode;
};

type DecodedToken = {
  role: string;
};

const AdminRoute = ({
  children,
}: Props) => {

  const token =
    localStorage.getItem(
      "token"
    );

  // NO TOKEN

  if (!token) {

    return (
      <Navigate
        to="/login"
      />
    );
  }

  try {

    const decoded =
      jwtDecode<DecodedToken>(
        token
      );

    // NOT ADMIN

    if (
      decoded.role !==
      "admin"
    ) {

      return (
        <Navigate
          to="/dashboard"
        />
      );
    }

    // ADMIN

    return children;

  } catch (err) {

    return (
      <Navigate
        to="/login"
      />
    );
  }
};

export default AdminRoute;