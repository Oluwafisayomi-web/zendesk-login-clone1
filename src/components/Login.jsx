import React from 'react'

const Login = () => {
  return (
    <main className='login-page'>
        <h1>Sign in to Zendesk</h1>
        <p className='subtext'>yoursubdomain.zendesk.com</p>
        <div className="input-wrapper">
            <input type="text"/>
            <span>.zendesk.com</span>
        </div>
        <a href="#" className='forgot'>Forgot your subdomain?</a>
        <button className='sign-btn'>Sign in</button>
        <button className='trial-btn'>New here? Start free trial</button>
        <div className="product-links">
          <a href="#">Sign in to Chat</a>
          <a href="#">Sign in to Sell</a>
          <a href="#">Sign in to Sunshine Conversations</a>

        </div>
    </main>

  )
}

export default Login