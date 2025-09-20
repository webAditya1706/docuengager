import './App.css';
import AllModals from './modals/AllModals';
import CustomRoutes from './routes/CustomRoutes';
import { ToastContainer } from 'react-toastify';

function App() {
  return (
    <div className="App ">
      <CustomRoutes />
       <AllModals />
      <ToastContainer/>
    </div>
  );
}

export default App;