import {createBrowserRouter, RouterProvider} from "react-router";
import Root from "./components/Root.tsx";
import GlobalStyle from "./styles/GlobalStyle";

export default function App() {
    const router = createBrowserRouter(
        [
            {path:"*", Component: Root}
        ]
    );

  return (
      <>
          <GlobalStyle/>
          <RouterProvider router={router}/>
      </>
  );
}
