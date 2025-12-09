import { BrowserRouter,Routes,Route } from "react-router-dom";
import Login from "./components/Login/Login";
import Signup from "./components/Signup/Signup";

const App = () => {
  return (
    <BrowserRouter>
    <Routes>
    <Route path='/' element={<Signup />} />
    <Route path='/login' element={<Login />} />
    <Route path='/signup' element={<Signup />} />
    </Routes>
    </BrowserRouter>
  )
};

export default App;