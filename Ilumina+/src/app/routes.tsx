import { createBrowserRouter } from "react-router";
import Splash from "./pages/Splash";
import Login from "./pages/Login";
import Register from "./pages/Register";
import CitizenMap from "./pages/CitizenMap";
import ReportForm from "./pages/ReportForm";
import ReportConfirmation from "./pages/ReportConfirmation";
import EditProfile from "./pages/EditProfile";
import Ranking from "./pages/Ranking";
import Notifications from "./pages/Notifications";
import ManagerDashboard from "./pages/ManagerDashboard";
import ManagerControl from "./pages/ManagerControl";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Splash,
  },
  {
    path: "/login",
    Component: Login,
  },
  {
    path: "/cadastro",
    Component: Register,
  },
  {
    path: "/mapa",
    Component: CitizenMap,
  },
  {
    path: "/relatar",
    Component: ReportForm,
  },
  {
    path: "/confirmacao",
    Component: ReportConfirmation,
  },
  {
    path: "/perfil/editar",
    Component: EditProfile,
  },
  {
    path: "/ranking",
    Component: Ranking,
  },
  {
    path: "/notificacoes",
    Component: Notifications,
  },
  {
    path: "/gestor",
    Component: ManagerDashboard,
  },
  {
    path: "/gestor/controle",
    Component: ManagerControl,
  },
]);
