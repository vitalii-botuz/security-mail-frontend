import { BrowserRouter } from 'react-router-dom';
import NavbarMenu from './Components/NavbarMenu';
import AppRoutes from './AppRoutes';


function App() {
  return (
      <BrowserRouter>
        <NavbarMenu />
        <AppRoutes />
      </BrowserRouter>
  );
}

export default App;