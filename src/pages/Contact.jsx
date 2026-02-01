// import React from "react";
import "./contact.css";

const Contact = () => {
    return (
        <section className="contact-section" id="contact">
            <div className="contact-container">
                <h2>যোগাযোগ করো</h2>
                <p>কোনো প্রজেক্ট বা প্রশ্ন থাকলে লিখো।</p>

                <form className="contact-form">
                    <input type="text" placeholder="তোমার নাম" required />
                    <input type="email" placeholder="তোমার ইমেল" required />
                    <textarea placeholder="বার্তা লিখো" rows="6" required></textarea>
                    <button type="submit">বার্তা পাঠাও</button>
                </form>
            </div>
        </section>
    );
};

export default Contact;
