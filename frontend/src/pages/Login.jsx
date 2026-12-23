
import React, { useState } from 'react';

import {
    CButton,
    CCard,
    CCardBody,
    CCol,
    CContainer,
    CForm,
    CFormCheck,
    CFormInput,
    CInputGroup,
    CInputGroupText,
    CRow,
    CAlert,
    CSpinner
} from '@coreui/react';

import CIcon from '@coreui/icons-react';

import {
    cilLockLocked,
    cilEnvelopeClosed,
    cilPeople,
    cilChart,
    cilShieldAlt
} from '@coreui/icons';

import { Link, useNavigate } from 'react-router-dom';

import api from '../api/axiosConfig';

import './Login.css';

function Login() {

    const navigate = useNavigate();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [rememberMe, setRememberMe] = useState(false);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const handleLogin = async (e) => {

        e.preventDefault();
        setError('');

        if (!email.trim() || !password) {
            setError('Please enter email and password');
            return;
        }

        setLoading(true);

        try {

            // Step 1: Get CSRF Token
            const csrfResponse = await api.get('/api/csrf');

            const csrfToken = csrfResponse.data.token;

            // Step 2: Prepare Login Data
            const params = new URLSearchParams();

            params.append('email', email.trim());
            params.append('password', password);

            // Step 3: Login API
            await api.post(
                '/api/auth/login',
                params,
                {
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                        'X-CSRF-TOKEN': csrfToken
                    }
                }
            );

            // Step 4: Success
            navigate('/dashboard', { replace: true });

        } catch (err) {

            console.error('Login Error:', err);

            if (err.response?.status === 401) {
                setError('Invalid email or password');

            } else if (err.response?.status === 403) {
                setError('Session expired or invalid CSRF token. Please try again.');

            } else {
                setError('Unable to connect to server. Please try again.');
            }

        } finally {
            setLoading(false);
        }
    };

    return (

        <div className="login-page">

            <CContainer fluid className="login-container">

                <CRow className="login-row">

                    {/* LEFT SIDE */}
                    <CCol lg={6} className="login-left">

                        <div className="brand-content">

                            <div className="brand-logo">
                                <CIcon icon={cilPeople} />
                            </div>

                            <h1>EMS Portal</h1>

                            <h2>
                                Manage Your Workforce
                                <br />
                                Smarter & Faster.
                            </h2>

                            <p className="brand-description">
                                A centralized Employee Management System
                                to manage employees, departments and
                                organizational activities efficiently.
                            </p>

                            <div className="feature-list">

                                <div className="feature-item">
                                    <CIcon icon={cilPeople} />
                                    <span>Employee Management</span>
                                </div>

                                <div className="feature-item">
                                    <CIcon icon={cilChart} />
                                    <span>Performance Tracking</span>
                                </div>

                                <div className="feature-item">
                                    <CIcon icon={cilShieldAlt} />
                                    <span>Secure Administration</span>
                                </div>

                            </div>

                            <div className="brand-footer">
                                © 2026 EMS Portal. All rights reserved.
                            </div>

                        </div>

                    </CCol>


                    {/* RIGHT SIDE */}
                    <CCol lg={6} className="login-right">

                        <CCard className="login-card border-0">

                            <CCardBody>

                                <div className="login-header">

                                    <div className="mobile-logo">
                                        <CIcon icon={cilPeople} />
                                    </div>

                                    <span className="welcome-label">
                                        WELCOME BACK
                                    </span>

                                    <h3>Sign In</h3>

                                    <p>
                                        Enter your credentials to access
                                        your EMS dashboard.
                                    </p>

                                </div>


                                {/* ERROR */}
                                {error && (

                                    <CAlert
                                        color="danger"
                                        dismissible
                                        onClose={() => setError('')}
                                    >
                                        {error}
                                    </CAlert>

                                )}


                                {/* FORM */}
                                <CForm onSubmit={handleLogin}>

                                    {/* EMAIL */}
                                    <div className="form-field">

                                        <label>
                                            Email Address
                                        </label>

                                        <CInputGroup className="custom-input">

                                            <CInputGroupText>
                                                <CIcon icon={cilEnvelopeClosed} />
                                            </CInputGroupText>

                                            <CFormInput
                                                type="email"
                                                placeholder="name@example.com"
                                                value={email}
                                                onChange={(e) =>
                                                    setEmail(e.target.value)
                                                }
                                                autoComplete="email"
                                                required
                                            />

                                        </CInputGroup>

                                    </div>


                                    {/* PASSWORD */}
                                    <div className="form-field">

                                        <label>
                                            Password
                                        </label>

                                        <CInputGroup className="custom-input">

                                            <CInputGroupText>
                                                <CIcon icon={cilLockLocked} />
                                            </CInputGroupText>

                                            <CFormInput
                                                type={showPassword ? 'text' : 'password'}
                                                placeholder="Enter your password"
                                                value={password}
                                                onChange={(e) =>
                                                    setPassword(e.target.value)
                                                }
                                                autoComplete="current-password"
                                                required
                                            />

                                            <CInputGroupText
                                                className="password-toggle"
                                                role="button"
                                                onClick={() => setShowPassword(!showPassword)}
                                                aria-label={showPassword ? "Hide password" : "Show password"}
                                            >
                                                {showPassword ? "Hide" : "Show"}
                                            </CInputGroupText>

                                        </CInputGroup>

                                    </div>


                                    {/* OPTIONS */}
                                    <div className="login-options">

                                        <CFormCheck
                                            id="rememberMe"
                                            label="Remember me"
                                            checked={rememberMe}
                                            onChange={(e) =>
                                                setRememberMe(e.target.checked)
                                            }
                                        />

                                        <Link to="/forgot-password">
                                            Forgot Password?
                                        </Link>

                                    </div>


                                    {/* BUTTON */}
                                    <CButton
                                        color="primary"
                                        type="submit"
                                        className="login-button"
                                        disabled={loading}
                                    >

                                        {loading ? (

                                            <>
                                                <CSpinner
                                                    size="sm"
                                                    className="me-2"
                                                />
                                                Signing In...
                                            </>

                                        ) : (

                                            'Sign In to Dashboard →'

                                        )}

                                    </CButton>

                                </CForm>


                                {/* REGISTER */}
                                <div className="register-section">

                                    <span>
                                        Don't have an account?
                                    </span>

                                    <Link to="/register">
                                        Create Account
                                    </Link>

                                </div>

                                <div className="security-note">
                                    <CIcon icon={cilShieldAlt} />
                                    Secure Employee Management Portal
                                </div>

                            </CCardBody>

                        </CCard>

                    </CCol>

                </CRow>

            </CContainer>

        </div>

    );
}

export default Login;
