import { createBrowserRouter } from "react-router";
import Root from "../Components/Root/Root";
import Home from "../Components/Home/Home";

export const router = createBrowserRouter([{
    path: '/',
    Component: Root,
    children: [
        {
            index: true, path: '/', Component: Home,
            loader: () => fetch('/gameData.json')
        },
        { path: '/game', element: <h1>Game page</h1> },
        { path: '/game/:id', element: <h1>Game 5 page</h1> },
    ],
},
{ path: '/login', element: <h1>Login page</h1> },
{ path: '/register', element: <h1>Register page</h1> },
])