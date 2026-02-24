import "./App.css";
import { RouterProvider } from "react-router";
import { router } from "./routes/routes";
import { Provider } from "react-redux";
import { store } from "./redux/store";
import CssBaseline from "@mui/material/CssBaseline";

function App() {
  return (
    <>
      <Provider store={store}>
        <CssBaseline />
        <RouterProvider router={router} />
      </Provider>
    </>
  );
}

export default App;
