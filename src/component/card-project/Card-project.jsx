import React from "react";
import "./Card-project.scss";
import { motion } from "framer-motion";

const CardProject = ({image, title, description, techs = []}) => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: .2 }}
            transition={{ duration: .5 }}
        >
            <div className="card-project-container">
                <div className="card-project">
                    <div className="image">
                        <img src={image} alt=""/>
                    </div>
                    <div className="project-title">
                        <span>{title}</span>
                    </div>
                    <div className="description">
                        <p>{description}</p>
                    </div>
                    <div className="tech">
                        {techs.map((tech, index) => (
                            <span key={index}>{tech}</span>
                        ))}
                    </div>    
                </div>
            </div>
        </motion.div>
    );
};

export default CardProject;