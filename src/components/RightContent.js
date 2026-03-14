import React, { useEffect, useState, useRef, useReducer } from 'react';
import { Route, Switch } from 'react-router-dom';
// import Settings from './Settings';
import Daily from './transition/Daily';
import Calendars from './transition/Calendars';
import Weekly from './transition/Weekly';
import Monthly from './transition/Monthly';
import Total from './transition/Total';
import Income from './stats/Income';
import Expenses from './stats/Expenses';
import Routes from '../Routes';


function RightContent({ children }) {

    return (
        <div className='rightcontent'>
            <div className='rightside'>
                {children}
            </div>
        </div>
    )
}

export default RightContent
