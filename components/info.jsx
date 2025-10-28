import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faEnvelope } from '@fortawesome/free-solid-svg-icons'
import { faLinkedin } from '@fortawesome/free-brands-svg-icons'

function Info() {
    return (
        <>
            <div className="info--container">
                    <img src="../assets/profile-pic.png" alt="Profile Picture" className="profile--pic" />
                    <h1 className="name--text">Hitesh Singh Solanki</h1>
                    <h2 className="job--title">Software Developer</h2>
                    <h3 className="website--link">hiteshsinghsolanki.website</h3>
                </div>
                <div className="button--container">
                    <button className="email--button"> <FontAwesomeIcon icon={faEnvelope} /> <a href="mailto:hiteshsinghsolanki@outlook.com">Email</a></button>
                    <button className="linkedin--button"><FontAwesomeIcon icon={faLinkedin} /> <a href="https://www.linkedin.com/in/hi8esh/" target="_blank" rel="noopener noreferrer">LinkedIn</a></button>
                </div>
        </>
    )
}

export default Info
