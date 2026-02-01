// import React from "react";
// import "./home.css";

// const Home = () => {
//     return (
//         <section className="home-section" id="home">
//             <div className="home-container">
//                 <div className="home-text">
//                     <h1>Welcome to My Portfolio</h1>
//                     <p>
//                         Hi! I’m Beauty, a web developer passionate about building modern and responsive websites.
//                         Explore my projects and learn more about my work.
//                     </p>
//                     <a href="#about" className="home-btn">Learn More</a>
//                 </div>
//                 <div className="home-image">
//                     <img src="https://via.placeholder.com/400" alt="Home" />
//                 </div>
//             </div>
//         </section>
//     );
// };

// export default Home;


import React from "react";
import "./home.css";

const Home = () => {
    return (
        <section className="home-section" id="home">
            <div className="home-container">
                <div className="home-text">
                    <h1>আমার পোর্টফোলিওতে স্বাগতম</h1>
                    <p>
                        আমি Beauty, একজন ওয়েব ডেভেলপার।
                        রেসপন্সিভ এবং সুন্দর ওয়েবসাইট বানাতে ভালোবাসি।
                        আমার প্রজেক্টগুলো দেখো এবং আমার কাজ সম্পর্কে জানো।
                    </p>
                    <a href="/about" className="home-btn">আরও জানো</a>
                </div>
                <div className="home-image">
                    <img src="https://via.placeholder.com/400" alt="Home" />
                </div>
            </div>
        </section>
    );
};

export default Home;
