import React, {useState} from 'react';

import {
    CButton, CCard, CCardBody, CCol, CContainer, CForm, CFormCheck, CFormInput, CInputGroup, CInputGroupText, CRow,
} from '@coreui/react';

import CIcon from '@coreui/icons-react';

import {
    cilUser, cilLockLocked,
} from '@coreui/icons';

import {Link, useNavigate} from 'react-router-dom';

function Login() {

    const navigate = useNavigate();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = (e) => {
        e.preventDefault();

        if (!email || !password) {
            alert('Please enter email and password');
            return;
        }

        // Demo login only. Replace with backend API authentication.
        console.log('Email:', email);
        console.log('Password:', password);

        // Navigate after successful API authentication.
        // navigate('/dashboard');
    };

    return (<div className="bg-body-tertiary min-vh-100 d-flex align-items-center">

            <CContainer>

                <CRow className="justify-content-center">

                    <CCol md={8} lg={6} xl={5}>

                        <CCard className="p-4 shadow border-0">

                            <CCardBody>

                                <div className="text-center mb-4">

                                    <h2 className="fw-bold text-primary">
                                        EMS Admin
                                    </h2>

                                    <h5 className="mt-3">
                                        Welcome Back!
                                    </h5>

                                    <p className="text-body-secondary">
                                        Sign in to your Employee Management System
                                    </p>

                                </div>

                                <CForm onSubmit={handleLogin}>

                                    {/* Email */}
                                    <div className="mb-3">

                                        <label className="form-label">
                                            Email Address
                                        </label>

                                        <CInputGroup>

                                            <CInputGroupText>
                                                <CIcon icon={cilUser}/>
                                            </CInputGroupText>

                                            <CFormInput
                                                type="email"
                                                placeholder="Enter your email"
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                required
                                            />

                                        </CInputGroup>

                                    </div>

                                    {/* Password */}
                                    <div className="mb-3">

                                        <label className="form-label">
                                            Password
                                        </label>

                                        <CInputGroup>

                                            <CInputGroupText>
                                                <CIcon icon={cilLockLocked}/>
                                            </CInputGroupText>

                                            <CFormInput
                                                type="password"
                                                placeholder="Enter your password"
                                                value={password}
                                                onChange={(e) => setPassword(e.target.value)}
                                                required
                                            />

                                        </CInputGroup>

                                    </div>

                                    {/* Remember Me */}
                                    <div className="d-flex justify-content-between align-items-center mb-4">

                                        <CFormCheck
                                            id="rememberMe"
                                            label="Remember me"
                                        />

                                        <Link to="/forgot-password">
                                            Forgot Password?
                                        </Link>

                                    </div>

                                    {/* Login Button */}
                                    <CButton
                                        color="primary"
                                        type="submit"
                                        className="w-100 py-2"
                                    >
                                        Sign In
                                    </CButton>

                                </CForm>

                                <hr/>
                                <div className="text-center mt-3">

    <span className="text-body-secondary">
        Don't have an account?
    </span>{' '}

                                    <Link to="/register">
                                        Register Now
                                    </Link>

                                </div>
                                <div className="text-center text-body-secondary small">
                                    © 2026 EMS Admin. All rights reserved.
                                </div>

                            </CCardBody>

                        </CCard>

                    </CCol>

                </CRow>

            </CContainer>

        </div>);
}

export default Login;
