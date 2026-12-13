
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
    CFormSelect,
    CRow,
} from '@coreui/react';

import { Link, useNavigate } from 'react-router-dom';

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
        role: 'Admin',
    });

    const [agree, setAgree] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value,
        });
    };

    const handleRegister = (e) => {
        e.preventDefault();

        if (formData.password !== formData.confirmPassword) {
            alert('Password and Confirm Password do not match');
            return;
        }

        if (!agree) {
            alert('Please accept Terms and Conditions');
            return;
        }

        console.log('Registration Data:', formData);

        // Connect your registration API here.

        alert('Registration form submitted successfully');

        navigate('/login');
    };

    return (

        <div className="bg-body-tertiary min-vh-100 d-flex align-items-center py-4">

            <CContainer>

                <CRow className="justify-content-center">

                    <CCol md={10} lg={8} xl={7}>

                        <CCard className="shadow border-0">

                            <CCardBody className="p-4 p-md-5">

                                {/* Header */}
                                <div className="text-center mb-4">

                                    <h2 className="fw-bold text-primary">
                                        EMS Admin
                                    </h2>

                                    <h5 className="mt-3">
                                        Create Your Account
                                    </h5>

                                    <p className="text-body-secondary">
                                        Register to access Employee Management System
                                    </p>

                                </div>

                                <CForm className="row g-3" onSubmit={handleRegister}>

                                    {/* Full Name */}
                                    <CCol md={6}>

                                        <CFormInput
                                            label="Full Name"
                                            name="name"
                                            placeholder="Enter full name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                        />

                                    </CCol>

                                    {/* Email */}
                                    <CCol md={6}>

                                        <CFormInput
                                            type="email"
                                            label="Email Address"
                                            name="email"
                                            placeholder="Enter email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                        />

                                    </CCol>

                                    {/* Mobile */}
                                    <CCol md={6}>

                                        <CFormInput
                                            type="tel"
                                            label="Mobile Number"
                                            name="mobile"
                                            placeholder="Enter mobile number"
                                            value={formData.mobile}
                                            onChange={handleChange}
                                            required
                                        />

                                    </CCol>

                                    {/* Role */}
                                    <CCol md={6}>

                                        <CFormSelect
                                            label="Account Role"
                                            name="role"
                                            value={formData.role}
                                            onChange={handleChange}
                                        >
                                            <option value="Admin">Admin</option>
                                            <option value="HR">HR</option>
                                            <option value="Employee">Employee</option>
                                        </CFormSelect>

                                    </CCol>

                                    {/* Password */}
                                    <CCol md={6}>

                                        <CFormInput
                                            type="password"
                                            label="Password"
                                            name="password"
                                            placeholder="Enter password"
                                            value={formData.password}
                                            onChange={handleChange}
                                            minLength={8}
                                            required
                                        />

                                    </CCol>

                                    {/* Confirm Password */}
                                    <CCol md={6}>

                                        <CFormInput
                                            type="password"
                                            label="Confirm Password"
                                            name="confirmPassword"
                                            placeholder="Confirm password"
                                            value={formData.confirmPassword}
                                            onChange={handleChange}
                                            minLength={8}
                                            required
                                        />

                                    </CCol>

                                    {/* Address */}
                                    <CCol xs={12}>

                                        <CFormInput
                                            label="Address"
                                            name="address"
                                            placeholder="Enter your address"
                                            value={formData.address}
                                            onChange={handleChange}
                                        />

                                    </CCol>

                                    {/* City */}
                                    <CCol md={5}>

                                        <CFormInput
                                            label="City"
                                            name="city"
                                            placeholder="Enter city"
                                            value={formData.city}
                                            onChange={handleChange}
                                        />

                                    </CCol>

                                    {/* State */}
                                    <CCol md={4}>

                                        <CFormSelect
                                            label="State"
                                            name="state"
                                            value={formData.state}
                                            onChange={handleChange}
                                        >
                                            <option value="">Choose State</option>
                                            <option value="Delhi">Delhi</option>
                                            <option value="Uttar Pradesh">Uttar Pradesh</option>
                                            <option value="Haryana">Haryana</option>
                                            <option value="Maharashtra">Maharashtra</option>
                                            <option value="Rajasthan">Rajasthan</option>
                                            <option value="Bihar">Bihar</option>
                                        </CFormSelect>

                                    </CCol>

                                    {/* Zip */}
                                    <CCol md={3}>

                                        <CFormInput
                                            label="PIN Code"
                                            name="zip"
                                            placeholder="PIN Code"
                                            value={formData.zip}
                                            onChange={handleChange}
                                        />

                                    </CCol>

                                    {/* Terms */}
                                    <CCol xs={12}>

                                        <CFormCheck
                                            id="terms"
                                            label="I agree to the Terms and Conditions"
                                            checked={agree}
                                            onChange={(e) => setAgree(e.target.checked)}
                                        />

                                    </CCol>

                                    {/* Register Button */}
                                    <CCol xs={12}>

                                        <CButton
                                            type="submit"
                                            color="primary"
                                            className="w-100 py-2"
                                        >
                                            Create Account
                                        </CButton>

                                    </CCol>

                                </CForm>

                                <hr className="my-4" />

                                <div className="text-center">

                                    <span className="text-body-secondary">
                                        Already have an account?
                                    </span>{' '}

                                    <Link to="/login" className="fw-semibold">
                                        Login
                                    </Link>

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
