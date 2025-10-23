import { createBrowserRouter } from "react-router";
import Root from "../Components/Root/Root";
import Home from "../Components/Home/Home";
import { Suspense } from "react";
import GamePage from "../Page/Game/GamePage";
import SingleGamePage from "../Page/SingleGamePage/SingleGamePage";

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
            path: '/game', element: <GamePage></GamePage>,
            loader: () => fetch('/gameData.json')
        },

        {
            path: '/game/:id',
            loader: () => fetch('/gameData.json'),
            element: <SingleGamePage></SingleGamePage>
        },
    ],
},
{ path: '/login', element: <h1>Login page</h1> },
{ path: '/register', element: <h1>Register page</h1> },
])