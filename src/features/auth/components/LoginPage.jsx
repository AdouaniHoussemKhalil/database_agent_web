import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router";
import { loginAsync } from "../../../store/slices/authSlice";
import { useTheme } from "../../../contexts/ThemeContext";
import { colors } from "../../../components/common/colors";
import { routes } from "../../../components/routing/Routes";
import Button from "../../../components/common/Button";

export default function LoginPage() {
  const { darkMode } = useTheme();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    const resultAction = await dispatch(loginAsync({ username, password }));
    setLoading(false);

    if (loginAsync.fulfilled.match(resultAction)) {
      navigate(routes.sql_convertor);
    }
  };

  const isButtonDisabled = !username || !password;

  return (
    <div
      className={`h-screen flex items-center justify-center bg-${
        darkMode ? "gray-900" : "white"
      }`}
    >
      <div
        className={`w-full max-w-sm bg-${
          darkMode ? "gray-800" : "grey"
        } p-8 rounded-lg shadow-md`}
      >
        <h2
          className={`text-2xl font-bold text-center text-${
            darkMode ? "white" : "black"
          } mb-6`}
        >
          Se connecter
        </h2>
        <div className="space-y-4">
          {error && <div className="text-red-500 text-center">{error}</div>}
          <div>
            <label
              htmlFor="username"
              className={`block  text-${darkMode ? "white" : "black"}`}
            >
              Nom d'utilisateur
            </label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              className="w-full p-3 mt-1 border rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label
              htmlFor="password"
              className={`block  text-${darkMode ? "white" : "black"}`}
            >
              Mot de passe
            </label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full p-3 mt-1 border rounded-lg focus:ring-2 focus:ring-blue-500"
            />
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Button onClick={handleLogin} text={"Se connecter"} isLoading={loading} isDisabled={isButtonDisabled} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
