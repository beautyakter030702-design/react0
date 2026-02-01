// import React from "react";
// import "./about.css";

// const About = () => {
//     return (
//         <section className="about-section" id="about">
//             <div className="about-container">
//                 <div className="about-text">
//                     <h2>About Me</h2>
//                     <p>
//                         Hi! I’m Beauty, a passionate developer who loves creating amazing web experiences.
//                         I enjoy learning new technologies and building projects that make life easier.
//                     </p>
//                     <p>
//                         I specialize in React, Node.js, Express, and MongoDB. My goal is to deliver
//                         clean, responsive, and user-friendly applications.
//                     </p>
//                 </div>
//                 <div className="about-image">
//                     <img src="https://via.placeholder.com/300" alt="About me" />
//                 </div>
//             </div>
//         </section>
//     );
// };

// export default About;
import React from "react";
import "./about.css";

const About = () => {
    return (
        <section className="about-section" id="about">
            <div className="about-container">
                <div className="about-text">
                    <h2>আমার সম্পর্কে</h2>
                    <p>
                        আমি Beauty, একজন প্যাশনেট ওয়েব ডেভেলপার।
                        নতুন টেকনোলজি শিখতে এবং সুন্দর প্রজেক্ট বানাতে ভালোবাসি।
                    </p>
                    <p>
                        আমি React, Node.js, Express, MongoDB এ দক্ষ।
                        ক্লিন এবং ইউজার-ফ্রেন্ডলি অ্যাপ বানানোই আমার লক্ষ্য।
                    </p>
                </div>
                <div className="about-image">
                    <img src="https://via.placeholder.com/300" alt="About me" />
                </div>
            </div>
        </section>
    );
};

export default About;
