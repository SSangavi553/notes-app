
import {Link} from 'react-router-dom'
import './index.css'
const Details = () =>
{
    return(
         <div className='detail-container'> 
                      <h1 className="notes-heading">📝 Notes App</h1>
                        <img src="https://tse4.mm.bing.net/th/id/OIP.qymiv86K5K-iMrpqs4_Y1gHaEC?pid=Api&P=0&h=180"
                                alt="notes"
                                className="notes-image"
                            />
                            <p className="notes-description">
                                This Notes App lets you securely store, edit, and manage your personal notes online.
                                Simple and fast, with login and registration features to keep your data safe.
                            </p>

                            <button><Link to="/register">Register Here</Link></button>
            </div>
    )
}

export default Details