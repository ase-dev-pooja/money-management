import './App.css';
import { useEffect } from "react";
import Routes from "./Routes";
import { useDispatch } from 'react-redux';
import { getAllTransaction, successToast, errorToast } from './Services';
import { OnLoad } from './redux/action';
import axios from 'axios';
import { useState } from 'react';

function App() {
  // const [allTransitionData, setallTransitionData] = useState(null);
  const [loaded, setLoaded] = useState(false)
  const dispatch = useDispatch();
  useEffect(() => {
    console.log(`localStorage.getItem('m-token')`, localStorage.getItem('m-token'))
    axios.defaults.headers.common['Authorization'] = localStorage.getItem('m-token' || '')
    setLoaded(true)
  }, [])
  if (!loaded) return null
  return (
    <div className="App">
      <Routes />
    </div>
  );
}

export default App;
