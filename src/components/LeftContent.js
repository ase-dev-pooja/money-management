import React from 'react'

import { Link } from "react-router-dom";

const left_sidebar = ['Trans', 'Stats', 'Accounts', 'Settings']

function LeftContent() {
    return (
        <ul className='leftcontent'>
            {
                left_sidebar.map(item =>
                    <li className=''>{
                        item != 'Stats'
                            ? <Link to={`/${item.toLowerCase()}`}>{item}</Link>
                            : <Link to={`/${item.toLowerCase()}/Monthly`}>{item}</Link>
                    }
                    </li>
                )
            }
        </ul>
    )
}

export default LeftContent
