import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function NavBar () {
  return (
    <div className = 'nav-container'>
      <div className = 'nav'>
        <div className = 'nav-item'>Discover</div>
        <div className = 'nav-item'>Messages</div>
        <div className = 'nav-item'>About</div>
        <div className = 'nav-item'>Likes</div>
        <div className = 'nav-item'>Me</div>
      </div>
    </div>
  )
}

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <NavBar />

      <div className = 'background'>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin='anonymous' />
        <link href="https://fonts.googleapis.com/css2?family=Inria+Serif:ital,wght@0,300;0,400;0,700;1,300;1,400;1,700&family=Katibeh&display=swap" rel="stylesheet" />

        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin='anonymous' />
        <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,200..800&display=swap" rel="stylesheet" />

        <div className='container'>
          <h1 className='item'>Meovv</h1>
          <h2 className = 'item'>Find Your<br />People Here at<br />Northwestern</h2>
          <button className = 'item account'>Create Account</button>
          <button className = 'item signin'>SSO Sign In</button>
          <h3 className = 'item'>Trouble signing in?</h3>
          <footer className = 'item'>By signing up, you agree to our <span>Terms</span>. Learn<br />how we use your data in our <span>Privacy Policy.</span></footer>
        </div>
      </div>
    </>
  )
}

export default App
