import React, { useState } from "react";
import { motion } from "framer-motion";
import Toggle from "../../component/toggle-theme/Toggle-theme";
import CardProject from "../../component/card-project/Card-project";
import CardSkills from "../../component/card-skills/Card-skills";
import Contact from "../../component/contact/Contact";

import "./Mobile.scss";
import me from "../../images/me.webp";

import { FaPhone, FaEnvelope } from 'react-icons/fa';
import { MoveUpRight } from 'lucide-react';
import { project, skills } from "../../data/data";

const Mobile = ({ handleChange, isChecked }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const downloadResume = () => {
        const fileId = "1MnQqRYPWkFi89MDRCFRgqiKpzJ2BBXPG";
        const url = `https://drive.google.com/uc?export=download&id=${fileId}`;

        const link = document.createElement("a");
        link.href = url;
        link.download = "MAHEFANIAINA_Jean_Elyse_Resume.pdf"; 
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
    };

    return (
        <>
        <div className="mobile-container">
            <div className="mobile-content">
                <div className="toggle-theme">
                    <Toggle 
                        handleChange={handleChange}
                        isChecked={isChecked}
                    /> 
                </div>
                <div className="cv" onClick={() => downloadResume()}>
                    Resume <MoveUpRight />    
                </div>
                <div className="img-info-container">
                    <div className="image-name">
                        <div className="image" onClick={() => setIsModalOpen(true)}>
                            <img src={me} alt="" />
                        </div>
                        <div className="names">
                            <div className="name">MAHEFANIAINA Jean Elysé</div>
                            <div className="title">Full-stack web developer <br />Junior IFS Technical Consultant</div>
                        </div>
                    </div>   
                </div>
                <Contact />
                <div className="section section-title">About Me</div>
                <div className="section section-about">
                    <p>
                        Full-stack web developer and junior IFS technical consultant, skilled in building modern, high-performance web applications and customizing ERP solutions. Experienced in React, Angular, Spring Boot, Node.js, and multi-database systems. Passionate about delivering secure, scalable, and efficient solutions that drive business success.
                    </p>
                </div>
                <div className="section section-title">Completed Project</div>
                <div className="section project-container">
                    {project.map((item, index)=>(
                        <CardProject 
                            key={index}
                            image={require(`../../images/${item.image}`)}
                            title={item.title}
                            description={item.description}
                            techs={item.techs}
                        />
                    ))}
                </div>
                
                <motion.div
                    className="section section-title"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true, amount: 1 }}
                    transition={{ duration: .5 }}
                >
                    Skills
                </motion.div>
                <div className="section skills">
                    {skills.map((item, index) => (
                        <CardSkills
                            key={index}
                            title={item.title}
                            skills={item.skills}
                        />
                    ))}
                </div>
                <div className="contect-bottom-container">
                    <div className="contact-bottom-content">
                        <div className="contact-content">
                            <div className="icon"><FaPhone size={20}/></div>
                            <div className="info">+261 34 26 658 76</div>
                        </div>
                        <div className="contact-content">
                            <div className="icon"><FaEnvelope size={20}/></div>
                            <div className="info">elyse.j.mahefaniaina@gmail.com</div>
                        </div>
                    </div>
                </div>
                <div className="copy">
                    &copy; 2025 Mahefaniaina Jean Elysé
                </div>
            </div>
        </div>
        {isModalOpen && (
            <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
                <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                    <img src={me} alt="profile" />
                </div>
            </div> 
        )}
        </>
    );
};

export default Mobile;
