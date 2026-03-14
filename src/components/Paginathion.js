import React, { useEffect, useState } from 'react';

const Pagination = (props) => {
    const { postsPerPage, totalPosts, paginate } = props
    const [current, setcurrent] = useState(1)
    const pageNumbers = [];

    useEffect(() => {
        setcurrent(1)
    }, [totalPosts])
    for (let i = 1; i <= Math.ceil(totalPosts / postsPerPage); i++) {
        pageNumbers.push(i);
    }

    return (
        <nav>
            <ul className='pagination flex'>
                {pageNumbers.map(number => (
                    <li key={number} onClick={() => { paginate(number); setcurrent(number) }} className='page-item'>
                        <span className='page-link' id={number} style={{ textDecoration: current == number ? 'underline' : 'none' }}>
                            {number}
                        </span>
                    </li>
                ))}
            </ul>
        </nav>
    );
};

export default Pagination;