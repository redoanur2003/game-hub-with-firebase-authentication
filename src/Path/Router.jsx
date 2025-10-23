import { createBrowserRouter } from "react-router";
import Root from "../Components/Root/Root";
import Home from "../Components/Home/Home";
import { Suspense } from "react";
import GamePage from "../Page/Game/GamePage";

export const router = createBrowserRouter([{
    path: '/',
    Component: Root,
    children: [
        {
            index: true, path: '/',
            element: <Suspense fallback={<h1>Data loading</h1>}>
                <Home></Home>
            </Suspense>
            ,
            loader: () => fetch('/gameData.json')
        },
        {
            path: '/game', element: <Suspense>
                <GamePage></GamePage>
            </Suspense>,
            loader: () => fetch('/gameData.json')
        },

        { path: '/game/:id', element: <h1>Game 5 page</h1> },
    ],
},
{ path: '/login', element: <h1>Login page</h1> },
{ path: '/register', element: <h1>Register page</h1> },
])