import React, { useReducer } from 'react'
import LeftContent from './LeftContent';
import RightContent from './RightContent';
import Header from './Header';
import Routes from '../Routes';

export const Context = React.createContext();

const reducer = (state, payload) => ({ ...state, ...payload });

function Dashboard(props) {
    const [open, setOpen] = useReducer(reducer, { open: false, edit: null }, reducer)
    // console.log(open.open, '--------------');
    return (
        <Context.Provider value={{ open, setOpen }}>
            <div>
                <Header />
                <div className='content flex'>
                    <LeftContent />
                    <RightContent children={props.children} />
                </div>
            </div>
        </Context.Provider>
    )
}

export default Dashboard
