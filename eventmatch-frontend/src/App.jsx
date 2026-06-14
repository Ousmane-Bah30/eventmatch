import { BrowserRouter } from 'react-router-dom';
import EventmatchProvider from './context/EventmatchContext';
import AppRoutes from './routes/AppRoutes';
import './App.css';

function App() {
  return (
    <EventmatchProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </EventmatchProvider>
  );
}

export default App;
