import React from "react";
import { motion } from "framer-motion";
import { FaFacebook, FaLinkedin, FaGithub, FaWhatsapp, FaEnvelope } from 'react-icons/fa';

import "./Contact.scss";

const Contact = () => {

    return (
        <div className="contact">
            <motion.a
                href="https://www.linkedin.com/in/elyse-mahefaniaina-b9bb18242/"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }} 
            >
                <FaLinkedin size={25} />
            </motion.a>
            <motion.a
                href="mailto:elyse.j.mahefaniaina@gmail.com"
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
            >
                <FaEnvelope size={25} />
            </motion.a>
            <motion.a
                href="https://wa.me/261342665876"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.9 }}
            >
                <FaWhatsapp size={25} />
            </motion.a>
            <motion.a
                href="https://github.com/Elyse-Mahefaniaina"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1.2 }}
            >
                <FaGithub size={25} />
            </motion.a>
            
        </div>
    );
};

export default Contact;