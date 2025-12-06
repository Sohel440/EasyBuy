import React from 'react'
import '../componentStyles/Footer.css';
import {Phone , Mail, GitHub, LinkedIn, YouTube, Instagram} from '@mui/icons-material'

const Footer = () => {
  return (
    <footer className='footer'>
        <div className="footer-container">
            {/* section 1 */}
            <div className="footer-section contact">
                <h3>Contact us</h3>
                <p><Phone fontSize='small'/>Phone : +91-8961361517</p>
                <p fontSize='small'><Mail/>Email : sbnammallick@gmail.com</p>
            </div>

            {/* section 2 */}
            <div className="footer-section social">
                <h1>Follow me</h1>
                <div className="social-links">
                    <a href="" target='_blank'>
                        <GitHub className='social-icon'/>
                    </a>
                    <a href="" target='_blank'>
                        <LinkedIn className='social-icon'/>
                    </a>
                    <a href="" target='_blank'>
                        <YouTube className='social-icon'/>
                    </a>
                    <a href="" target='_blank'>
                        <Instagram className='social-icon'/>
                    </a>
                </div>
            </div>

            {/* section 3 */}
            <div className="footer-section about">
                <h3>About</h3>
                <p>Providing web development tutorials and courses to help you grow your skills.</p>
            </div>
        </div>
        <div className="footer-bottom">
            <p>&copy; 2025 Sohel Mollick 🔥. All right reserve</p>

        </div>
    </footer>
  )
}

export default Footer
