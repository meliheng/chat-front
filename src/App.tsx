import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './store/store';
import { AuthProvider } from './context/AuthContext';
import { SocketProvider } from './context/SocketContext';
import Login from './components/Login';
import Register from './components/Register';
import Rooms from './pages/Rooms';
import './App.css';

function App() {
    return (
        <Provider store={store}>
            <AuthProvider>
                <SocketProvider>
                    <BrowserRouter>
                        <Routes>
                            <Route path="/login" element={<Login />} />
                            <Route path="/register" element={<Register />} />
                            <Route path="/rooms" element={<Rooms />} />
                            <Route path="/" element={<Navigate to="/login" replace />} />
                        </Routes>
                    </BrowserRouter>
                </SocketProvider>
            </AuthProvider>
        </Provider>
    );
}

export default App;