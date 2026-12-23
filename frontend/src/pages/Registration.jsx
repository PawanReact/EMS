import React, { useState } from 'react';
import { registerUser } from '../api/authApi';

import {
    CButton,
    CCard,
    CCardBody,
    CCol,
    CContainer,
    CForm,
    CFormCheck,
    CFormInput,
    CFormSelect,
    CInputGroup,
    CInputGroupText,
    CRow,
    CAlert
} from '@coreui/react';

import CIcon from '@coreui/icons-react';

import {
    cilPeople,
    cilUser,
    cilEnvelopeClosed,
    cilPhone,
    cilLockLocked,
    cilLocationPin,
    cilShieldAlt,
    cilChart
} from '@coreui/icons';

import { Link, useNavigate } from 'react-router-dom';

import './Registration.css';

function Registration() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        mobile: '',
        password: '',
        confirmPassword: '',
        address: '',
        city: '',
        state: '',
        zip: '',
        role: 'Employee',
    });

    const [loading, setLoading] = useState(false);

    const [agree, setAgree] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e) => {

        const { name, value } = e.target;

        setFormData(prev => ({
            ...prev,
            [name]: value
        }));

        setError('');
    };


    const handleRegister = async (e) => {

        e.preventDefault();

        setError('');

        // Step 1: Password Validation
        if (formData.password !== formData.confirmPassword) {

            setError('Password and Confirm Password do not match');

            return;
        }

        // Step 2: Minimum Password Length
        if (formData.password.length < 8) {

            setError('Password must contain at least 8 characters');

            return;
        }

        // Step 3: Terms Validation
        if (!agree) {

            setError('Please accept Terms and Conditions');

            return;
        }

        // Step 4: Prepare API Request Data
        const registrationData = {

            name: formData.name.trim(),

            email: formData.email.trim(),

            mobile: formData.mobile.trim(),

            password: formData.password,

            address: formData.address.trim(),

            city: formData.city.trim(),

            state: formData.state,

            zip: formData.zip.trim()

        };

        try {

            setLoading(true);

            // Step 5: Call Registration API
            const response = await registerUser(registrationData);

            // Step 6: Success Message
            alert(response.message);

            // Step 7: Navigate to Login
            navigate('/login');

        } catch (error) {

            console.error('Registration Error:', error);

            const message =
                error.response?.data?.message ||
                'Registration failed. Please try again.';

            setError(message);

        } finally {

            setLoading(false);

        }
    };


    return (

        <div className="registration-page">

            <CContainer fluid className="registration-container">

                <CRow className="registration-row">

                    {/* LEFT BRANDING SECTION */}

                    <CCol lg={4} className="registration-left">

                        <div className="registration-brand">

                            <div className="registration-logo">
                                <CIcon icon={cilPeople} />
                            </div>

                            <h2>EMS Portal</h2>

                            <h3>
                                Build Your
                                <br />
                                Workforce
                                <br />
                                Smarter.
                            </h3>

                            <p>
                                Join our Employee Management System
                                and simplify your organization's
                                workforce management.
                            </p>

                            <div className="registration-features">

                                <div className="registration-feature">
                                    <CIcon icon={cilPeople} />
                                    <span>Smart Employee Management</span>
                                </div>

                                <div className="registration-feature">
                                    <CIcon icon={cilChart} />
                                    <span>Performance Monitoring</span>
                                </div>

                                <div className="registration-feature">
                                    <CIcon icon={cilShieldAlt} />
                                    <span>Secure Account Access</span>
                                </div>

                            </div>

                            <div className="registration-footer">
                                © 2026 EMS Portal. All rights reserved.
                            </div>

                        </div>

                    </CCol>

                    {/* RIGHT FORM SECTION */}

                    <CCol lg={8} className="registration-right">

                        <CCard className="registration-card border-0">

                            <CCardBody>

                                {/* HEADER */}

                                <div className="registration-header">

                                    <div className="registration-mobile-logo">
                                        <CIcon icon={cilPeople} />
                                    </div>

                                    <span className="registration-label">
                                        GET STARTED
                                    </span>

                                    <h3>Create Your Account</h3>

                                    <p>
                                        Fill in your details to create
                                        your EMS account.
                                    </p>

                                </div>


                                {/* ERROR MESSAGE */}

                                {error && (

                                    <CAlert
                                        color="danger"
                                        dismissible
                                        onClose={() => setError('')}
                                    >
                                        {error}
                                    </CAlert>

                                )}


                                <CForm onSubmit={handleRegister}>

                                    {/* PERSONAL INFORMATION */}

                                    <div className="registration-section-title">

                                        <span className="section-icon">
                                            <CIcon icon={cilUser} />
                                        </span>

                                        <div>
                                            <h5>Personal Information</h5>
                                            <p>Enter your basic details</p>
                                        </div>

                                    </div>


                                    <CRow className="g-3">

                                        {/* NAME */}

                                        <CCol md={6}>

                                            <label className="registration-field-label">
                                                Full Name
                                            </label>

                                            <CInputGroup className="registration-input">

                                                <CInputGroupText>
                                                    <CIcon icon={cilUser} />
                                                </CInputGroupText>

                                                <CFormInput
                                                    type="text"
                                                    name="name"
                                                    placeholder="Enter full name"
                                                    value={formData.name}
                                                    onChange={handleChange}
                                                    autoComplete="name"
                                                    required
                                                />

                                            </CInputGroup>

                                        </CCol>


                                        {/* EMAIL */}

                                        <CCol md={6}>

                                            <label className="registration-field-label">
                                                Email Address
                                            </label>

                                            <CInputGroup className="registration-input">

                                                <CInputGroupText>
                                                    <CIcon icon={cilEnvelopeClosed} />
                                                </CInputGroupText>

                                                <CFormInput
                                                    type="email"
                                                    name="email"
                                                    placeholder="name@example.com"
                                                    value={formData.email}
                                                    onChange={handleChange}
                                                    autoComplete="email"
                                                    required
                                                />

                                            </CInputGroup>

                                        </CCol>


                                        {/* MOBILE */}

                                        <CCol md={6}>

                                            <label className="registration-field-label">
                                                Mobile Number
                                            </label>

                                            <CInputGroup className="registration-input">

                                                <CInputGroupText>
                                                    <CIcon icon={cilPhone} />
                                                </CInputGroupText>

                                                <CFormInput
                                                    type="tel"
                                                    name="mobile"
                                                    placeholder="Enter mobile number"
                                                    value={formData.mobile}
                                                    onChange={handleChange}
                                                    autoComplete="tel"
                                                    required
                                                />

                                            </CInputGroup>

                                        </CCol>


                                        {/* ROLE */}

                                        <CCol md={6}>

                                            <label className="registration-field-label">
                                                Account Role
                                            </label>

                                            <CFormSelect
                                                className="registration-select"
                                                name="role"
                                                value={formData.role}
                                                onChange={handleChange}
                                            >
                                                <option value="Admin">Admin</option>
                                                <option value="HR">HR</option>
                                                <option value="Employee">Employee</option>
                                            </CFormSelect>

                                        </CCol>

                                    </CRow>


                                    {/* ACCOUNT SECURITY */}

                                    <div className="registration-section-title mt-4">

                                        <span className="section-icon">
                                            <CIcon icon={cilLockLocked} />
                                        </span>

                                        <div>
                                            <h5>Account Security</h5>
                                            <p>Create a secure password</p>
                                        </div>

                                    </div>


                                    <CRow className="g-3">

                                        {/* PASSWORD */}

                                        <CCol md={6}>

                                            <label className="registration-field-label">
                                                Password
                                            </label>

                                            <CInputGroup className="registration-input">

                                                <CInputGroupText>
                                                    <CIcon icon={cilLockLocked} />
                                                </CInputGroupText>

                                                <CFormInput
                                                    type={showPassword ? 'text' : 'password'}
                                                    name="password"
                                                    placeholder="Create password"
                                                    value={formData.password}
                                                    onChange={handleChange}
                                                    autoComplete="new-password"
                                                    minLength={8}
                                                    required
                                                />

                                                <CInputGroupText
                                                    className="registration-toggle"
                                                    role="button"
                                                    onClick={() =>
                                                        setShowPassword(!showPassword)
                                                    }
                                                >
                                                    {showPassword ? 'Hide' : 'Show'}
                                                </CInputGroupText>

                                            </CInputGroup>

                                            <small className="field-hint">
                                                Minimum 8 characters
                                            </small>

                                        </CCol>


                                        {/* CONFIRM PASSWORD */}

                                        <CCol md={6}>

                                            <label className="registration-field-label">
                                                Confirm Password
                                            </label>

                                            <CInputGroup className="registration-input">

                                                <CInputGroupText>
                                                    <CIcon icon={cilLockLocked} />
                                                </CInputGroupText>

                                                <CFormInput
                                                    type={showConfirmPassword ? 'text' : 'password'}
                                                    name="confirmPassword"
                                                    placeholder="Confirm password"
                                                    value={formData.confirmPassword}
                                                    onChange={handleChange}
                                                    autoComplete="new-password"
                                                    minLength={8}
                                                    required
                                                />

                                                <CInputGroupText
                                                    className="registration-toggle"
                                                    role="button"
                                                    onClick={() =>
                                                        setShowConfirmPassword(!showConfirmPassword)
                                                    }
                                                >
                                                    {showConfirmPassword ? 'Hide' : 'Show'}
                                                </CInputGroupText>

                                            </CInputGroup>

                                        </CCol>

                                    </CRow>

                                    {/* ADDRESS INFORMATION */}

                                    <div className="registration-section-title mt-4">

                                        <span className="section-icon">
                                            <CIcon icon={cilLocationPin} />
                                        </span>

                                        <div>
                                            <h5>Address Information</h5>
                                            <p>Enter your location details</p>
                                        </div>

                                    </div>


                                    <CRow className="g-3">

                                        {/* ADDRESS */}

                                        <CCol xs={12}>

                                            <label className="registration-field-label">
                                                Address
                                            </label>

                                            <CFormInput
                                                name="address"
                                                placeholder="Enter your address"
                                                value={formData.address}
                                                onChange={handleChange}
                                                autoComplete="street-address"
                                            />

                                        </CCol>


                                        {/* CITY */}

                                        <CCol md={5}>

                                            <label className="registration-field-label">
                                                City
                                            </label>

                                            <CFormInput
                                                name="city"
                                                placeholder="Enter city"
                                                value={formData.city}
                                                onChange={handleChange}
                                                autoComplete="address-level2"
                                            />

                                        </CCol>


                                        {/* STATE */}

                                        <CCol md={4}>

                                            <label className="registration-field-label">
                                                State
                                            </label>

                                            <CFormSelect
                                                name="state"
                                                className="registration-select"
                                                value={formData.state}
                                                onChange={handleChange}
                                                autoComplete="address-level1"
                                            >

                                                <option value="">
                                                    Choose State
                                                </option>

                                                <option value="Delhi">Delhi</option>
                                                <option value="Uttar Pradesh">Uttar Pradesh</option>
                                                <option value="Haryana">Haryana</option>
                                                <option value="Maharashtra">Maharashtra</option>
                                                <option value="Rajasthan">Rajasthan</option>
                                                <option value="Bihar">Bihar</option>

                                            </CFormSelect>

                                        </CCol>


                                        {/* PIN */}

                                        <CCol md={3}>

                                            <label className="registration-field-label">
                                                PIN Code
                                            </label>

                                            <CFormInput
                                                name="zip"
                                                placeholder="PIN Code"
                                                value={formData.zip}
                                                onChange={handleChange}
                                                autoComplete="postal-code"
                                            />

                                        </CCol>

                                    </CRow>


                                    {/* TERMS */}

                                    <div className="registration-terms mt-4">

                                        <CFormCheck
                                            id="terms"
                                            checked={agree}
                                            onChange={(e) =>
                                                setAgree(e.target.checked)
                                            }
                                            label={
                                                <>
                                                    I agree to the
                                                    {' '}
                                                    <Link to="/terms">
                                                        Terms and Conditions
                                                    </Link>
                                                </>
                                            }
                                        />

                                    </div>


                                    {/* REGISTER BUTTON */}

                                    <CButton
                                        type="submit"
                                        color="primary"
                                        className="registration-button"
                                        disabled={loading}
                                    >
                                        {loading ? 'Creating Account...' : 'Create My Account →'}
                                    </CButton>

                                </CForm>


                                {/* LOGIN LINK */}

                                <div className="registration-login">

                                    <span>
                                        Already have an account?
                                    </span>

                                    <Link to="/login">
                                        Sign In
                                    </Link>

                                </div>


                                {/* SECURITY FOOTER */}

                                <div className="registration-security">

                                    <CIcon icon={cilShieldAlt} />

                                    Your information is protected and secure.

                                </div>

                            </CCardBody>

                        </CCard>

                    </CCol>

                </CRow>

            </CContainer>

        </div>

    );
}

export default Registration;
