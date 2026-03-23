import React from 'react'
import { Link } from 'react-router-dom'

const Welcome = () => {
  return (
    <div>
        Welcome
        <ul>
            <li><Link to='/welcome/page1'></Link></li>
            <li><Link to='/welcome/page2'></Link></li>
        </ul>
    </div>
  )
}

export default Welcome