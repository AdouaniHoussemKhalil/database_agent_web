import { createRoot } from "react-dom/client";
import { AppRoutes } from "./components/routing/Routes";
import { ThemeProvider } from "./contexts/ThemeContext";
import { AuthentificationProvider } from "./contexts/AuthContext";
import { Provider } from "react-redux";
import "./index.css";
import store from "./store/store";
import { BrowserRouter } from "react-router-dom";

createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <ThemeProvider>
      <AuthentificationProvider>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </AuthentificationProvider>
    </ThemeProvider>
  </Provider>
);
