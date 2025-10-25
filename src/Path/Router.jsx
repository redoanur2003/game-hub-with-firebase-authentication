import { createBrowserRouter } from "react-router";
import Root from "../Components/Root/Root";
import Home from "../Components/Home/Home";
import { Suspense } from "react";
import GamePage from "../Page/Game/GamePage";
import SingleGamePage from "../Page/SingleGamePage/SingleGamePage";
import Login from "../Components/Login/Login";
import Register from "../Components/Register/Register";
import PrivateRoute from "../Auth/Private/PrivatrRouter";
import ForgetPassword from "../Components/Login/ForgetPassword";
import Profile from "../Components/Profile/Profile";
import UpdateProfile from "../Components/Profile/UpdateProfile";
import LoadingSpinner from "../Components/Loading/LoadingSpinner";
import ErrorApp from "../Page/Error/ErrorApp";
import ErrorPage from "../Page/Error/ErrorPage";
import Thanks from "../Components/Footer/Thanks";

export const router = createBrowserRouter([{
    path: '/',
    Component: Root,
    hydrateFallbackElement: <LoadingSpinner></LoadingSpinner>,
    errorElement: <ErrorPage></ErrorPage>,
    children: [
        {
            index: true, path: '/',
            element: <Home></Home>
            ,
            loader: () => fetch('/gameData.json')
        },
        {
            path: '/game', element: <PrivateRoute>
                <GamePage></GamePage>
            </PrivateRoute>,
            loader: () => fetch('/gameData.json')
        },

        {
            path: '/game/:id',
            loader: () => fetch('/gameData.json'),
            element: <PrivateRoute>
                <SingleGamePage></SingleGamePage>
            </PrivateRoute>,
            errorElement: <ErrorApp></ErrorApp>

        },
        {
            path: '/Profile',
            element: <PrivateRoute>
                <Profile></Profile>
            </PrivateRoute>
        },
        {
            path: '/update',
            element: <PrivateRoute>
                <UpdateProfile></UpdateProfile>
            </PrivateRoute>
        },
        { path: '/login', element: <Login></Login> },
        { path: '/register', element: <Register></Register> },
        { path: '/forget', element: <ForgetPassword></ForgetPassword> },
        { path: '/thanks', element: <Thanks></Thanks> },
    ],
},
])