import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LoginFormData } from '../types';
import './Auth.css';

const Login = () => {
    const navigate = useNavigate();
    const { login, isLoading, error, clearError } = useAuth();
    const [formData, setFormData] = useState<LoginFormData>({
        username: '',
        password: '',
    });
    const [localError, setLocalError] = useState('');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
        setLocalError('');
        clearError();
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLocalError('');

        try {
            // Basic validation
            if (!formData.username || !formData.password) {
                setLocalError('Lütfen tüm alanları doldurun');
                return;
            }

            await login(formData);
            navigate('/rooms');
        } catch (err) {
            // Error is already handled in Redux state
            console.error('Login error:', err);
        }
    };

    const displayError = error || localError;

    return (
        <div className="auth-container">
            <div className="auth-card">
                <div className="auth-header">
                    <h1>Hoş Geldiniz</h1>
                    <p>Sohbet uygulamasına giriş yapın</p>
                </div>

                <form onSubmit={handleSubmit} className="auth-form">
                    {displayError && <div className="error-message">{displayError}</div>}

                    <div className="form-group">
                        <label htmlFor="username">Kullanıcı Adı</label>
                        <input
                            type="text"
                            id="username"
                            name="username"
                            value={formData.username}
                            onChange={handleChange}
                            placeholder="Kullanıcı adınızı girin"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Şifre</label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="Şifrenizi girin"
                            required
                        />
                    </div>

                    <button type="submit" className="auth-button" disabled={isLoading}>
                        {isLoading ? 'Giriş yapılıyor...' : 'Giriş Yap'}
                    </button>

                    <div className="auth-footer">
                        <p>
                            Hesabınız yok mu?{' '}
                            <Link to="/register" className="auth-link">
                                Kayıt Ol
                            </Link>
                        </p>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Login;