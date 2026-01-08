import './App.css';

import { RoutePage } from './function/route';
import { ModalDetail } from './context/modalContext';
import { AdminProvider } from './context/adminContext';

function App() {
  return (
    <>
      <AdminProvider>
        <ModalDetail>
          <RoutePage />
        </ModalDetail>
      </AdminProvider>
    </>
  );
}

export default App;
