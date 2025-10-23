import React, { use } from 'react';
import { Navigate, useLocation } from 'react-router';
import { AuthContext } from '../AuthContex/AuthContex';

const PrivateRoute = ({ children }) => {
    const { user } = use(AuthContext);
    const location = useLocation();
    console.log(location);
    if (user) {
        return children;
    }
    return (
        <Navigate state={location.pathname} to='/login'></Navigate>
    );
};

export default PrivateRoute;