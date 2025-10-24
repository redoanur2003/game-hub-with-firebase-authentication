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

export const router = createBrowserRouter([{
    path: '/',
    Component: Root,
    hydrateFallbackElement: <h1>Data loading</h1>,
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
            </PrivateRoute>
        },
    ],
},
{ path: '/login', element: <Login></Login> },
{ path: '/register', element: <Register></Register> },
{ path: '/forget', element: <ForgetPassword></ForgetPassword> },
])