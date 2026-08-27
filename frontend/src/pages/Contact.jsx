import React from 'react'
import SignUp from './SignUp'
import SignIn from './SignIn'

function Contact() {
  return (
    <div>
      <h1>Contact</h1>
      <SignUp/>

      <br/>
      <h6>Already have a account Sign in</h6>
      <SignIn></SignIn>


    </div>
    
  )
}

export default Contact