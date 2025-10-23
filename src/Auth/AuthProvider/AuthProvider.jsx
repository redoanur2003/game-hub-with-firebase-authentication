import React from 'react';
import { AuthContext } from '../AuthContex/AuthContex';

const AuthProvider = ({ children }) => {

    const data = { name: 'redoan' };

    return (
        <div>
            <AuthContext value={data}>{children}</AuthContext>
        </div>
    );
};

export default AuthProvider;