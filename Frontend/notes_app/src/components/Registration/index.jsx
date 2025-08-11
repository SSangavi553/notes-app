import {useState} from 'react'

import {Link} from 'react-router-dom'
import './index.css'

const Registration = () => {

const [formData, setData] = useState({username: "", 
    email : '',
    number : '',
    password:''
})

const [err, setErr] = useState('')

const onChangeValue = (e) =>
{
    setData(preState => ({...preState, [e.target.name] : e.target.value }))
}

const onSubmitForm = e => {
        e.preventDefault();

        if(formData.username === "")
        {
            setErr("**Enter The UserName")
            return
        }else if(!formData.email.includes('@'))
        {
            setErr('**Enter the valid Email')
            return
        }else if(formData.number.length !== 10 )
        {
            setErr('**Enter the valid Phone Number')
            return
        }else if(formData.password.length < 7)
        {
            setErr('**Enter Valid Password')
            return
        }
        else{
            setErr('')
            alert('Registration Completed')
            setData({
            username: "",
            email: "",
            number: "",
            password: ""
            })

        }

}

    return(
       <div className='main-register-container'>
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

                            <button><Link to="/login">Login Here</Link></button>
            </div>
        
            <div className='register-container'>
                <h1 className='register-heading'>Register Here!!!!! </h1>
                <form onSubmit={onSubmitForm}>
                    <input type="text" name="username" placeholder="Enter Your User Name" onChange={onChangeValue}/>
                    <input type="email" name="email" placeholder="Enter Your E-mail" onChange={onChangeValue}/>
                    <input type="tel" name="number" placeholder="Enter Your Phone Number" onChange={onChangeValue}/>
                    <input type="password" name="password" placeholder="Enter Your 7 Digit Password" onChange={onChangeValue}/>
                    <p className='error'>{err}</p>
                    <button type="submit">Register</button>
                </form>
            </div>
       </div>
    )
}
 export default Registration