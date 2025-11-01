import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { RegisterFormData } from '../types';
import './Auth.css';

const Register = () => {
    const navigate = useNavigate();
    const { register, isLoading, error, clearError } = useAuth();
    const [formData, setFormData] = useState<RegisterFormData>({
        email: '',
        username: '',
        password: '',
        gender: 'belirtmek_istemiyorum',
    });
    const [localError, setLocalError] = useState('');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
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
            if (!formData.email || !formData.username || !formData.password) {
                setLocalError('Lütfen tüm alanları doldurun');
                return;
            }

            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(formData.email)) {
                setLocalError('Lütfen geçerli bir e-posta adresi girin');
                return;
            }

            // Password validation
            if (formData.password.length < 6) {
                setLocalError('Şifre en az 6 karakter olmalıdır');
                return;
            }

            await register(formData);
            navigate('/rooms');
        } catch (err) {
            // Error is already handled in Redux state
            console.error('Register error:', err);
        }
    };

    const displayError = error || localError;

    return (
        <div className="auth-container">
            <div className="auth-card">
                <div className="auth-header">
                    <h1>Hesap Oluştur</h1>
                    <p>Yeni bir hesap oluşturun</p>
                </div>

                <form onSubmit={handleSubmit} className="auth-form">
                    {displayError && <div className="error-message">{displayError}</div>}

                    <div className="form-group">
                        <label htmlFor="email">E-posta</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="ornek@email.com"
                            required
                        />
                    </div>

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
                            placeholder="En az 6 karakter"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="gender">Cinsiyet</label>
                        <select
                            id="gender"
                            name="gender"
                            value={formData.gender}
                            onChange={handleChange}
                        >
                            <option value="erkek">Erkek</option>
                            <option value="kadın">Kadın</option>
                            <option value="belirtmek_istemiyorum">Belirtmek İstemiyorum</option>
                        </select>
                    </div>

                    <button type="submit" className="auth-button" disabled={isLoading}>
                        {isLoading ? 'Kayıt yapılıyor...' : 'Kayıt Ol'}
                    </button>

                    <div className="auth-footer">
                        <p>
                            Zaten hesabınız var mı?{' '}
                            <Link to="/login" className="auth-link">
                                Giriş Yap
                            </Link>
                        </p>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Register;
