import React from 'react';
import { Route, Navigate } from 'react-router-dom';
import { isLogin,GetRole } from '../utils';

const PublicRoute = ({ component: Component, restricted, ...rest }) => {
    
    return (
        <Route
        {...rest}
        element={
            
            isLogin() && restricted  && GetRole() == "administrateur" ?
            <Navigate to="/admin/dashboard" /> 
              :     isLogin() && restricted  && GetRole() == "laboratoire"   ?  <Navigate to="/laboratoire/users" />  : <Component />
              
        }
      />
       
    );
};

export default PublicRoute;