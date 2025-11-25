import React from 'react';
import { Wine } from 'lucide-react';

const AgeVerification = ({ onVerify }) => {
    return (
        <div className="age-verify-container">
            <div className="age-verify-card">
                <Wine className="age-verify-icon" size={64} />
                <h1 className="age-verify-title">Age Verification</h1>
                <p className="age-verify-text">You must be 21 years or older to enter this site.</p>
                <p className="age-verify-subtext">By entering, you agree to our terms and conditions.</p>
                <button onClick={onVerify} className="age-verify-btn">
                    I am 21 or older
                </button>
            </div>
        </div>
        );
};

export default AgeVerification;
