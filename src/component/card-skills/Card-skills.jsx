import React from "react";
import './Card-skills.scss';
import { motion } from "framer-motion";

const CardSkills = ({title, skills = []}) =>{
    return (
        <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: .5 }}
            transition={{ duration: .5 }}
        >
            <div className="card-skills-container">
                <div className="title">{title}</div>
                <div className="skills-container">
                {skills.map((item, index) => (
                    <span key={index}>{item}</span>
                ))}    
                </div>            
            </div>
        </motion.div>
    );
};

export default CardSkills;