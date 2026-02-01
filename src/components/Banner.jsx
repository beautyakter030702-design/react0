import React from "react";
import "./Banner.css";
import { FaPhoneAlt, FaUsers, FaRegCalendarAlt } from "react-icons/fa";

// ✅ Removed logo import to prevent Vite errors

export default function Banner() {
    return (
        <div className="banner">
            {/* Top Header */}
            <div className="banner-header">
                <h1>We Are Hiring!</h1>
                <p className="subtitle">Join Our BEAUTY Team</p>
            </div>

            {/* Center / Main Content */}
            <div className="banner-content">
                <h2>Receptionist (Full Time)</h2>
                <ul>
                    <li>
                        <FaUsers className="icon" /> Manage front desk and greet clients
                    </li>
                    <li>
                        <FaPhoneAlt className="icon" /> Handle calls and email inquiries efficiently
                    </li>
                    <li>
                        <FaRegCalendarAlt className="icon" /> Maintain appointment schedules and office records
                    </li>
                </ul>
            </div>

            {/* Bottom / Footer */}
            <div className="banner-footer">
                {/* Placeholder logo */}
                <img src="public/BGFG.png" alt="Logo" className="logo" />
                <p>Contact: 0123456789 <br /> Beautyhasan @gmail.com</p>
            </div>
            <div>
                <h5>Dist:Moulvibazar <br />Phone:-365609866</h5> <p>Location:Moulvibazar Road <br />Chomonay</p>
            </div>
        </div>
    );
}
