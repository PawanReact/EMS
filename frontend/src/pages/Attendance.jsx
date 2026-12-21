
import React from "react";

import {
    CCard,
    CCardBody,
    CCardHeader,
} from "@coreui/react";

import CIcon from "@coreui/icons-react";
import { cilCalendar } from "@coreui/icons";

const Attendance = () => {

    return (

        <div className="container-fluid px-3">

            <div className="d-flex justify-content-between align-items-center mb-4">

                <div>
                    <h2 className="fw-bold mb-1">
                        Attendance Management
                    </h2>

                    <p className="text-body-secondary mb-0">
                        Manage employee daily attendance.
                    </p>
                </div>

            </div>

            <CCard className="border-0 shadow-sm">

                <CCardHeader className="bg-transparent py-3">

                    <h5 className="fw-bold mb-0">
                        <CIcon
                            icon={cilCalendar}
                            className="me-2 text-primary"
                        />
                        Attendance Overview
                    </h5>

                </CCardHeader>

                <CCardBody>

                    <h6>Welcome to Attendance Management!</h6>

                    <p className="text-body-secondary mb-0">
                        Your attendance module is ready for development.
                    </p>

                </CCardBody>

            </CCard>

        </div>

    );

};

export default Attendance;
