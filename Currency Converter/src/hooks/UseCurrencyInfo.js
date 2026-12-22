import React from 'react'
import { useEffect,useState } from 'react'

const UseCurrencyInfo = (currency) => {

    const [data,setData] = useState({})
    useEffect(()=>{
        fetch(`https://v6.exchangerate-api.com/v6/e3775b3956fda60573f5ef9e/latest/${currency}`)
        .then((res)=>res.json)
        .then((res)=>setData(res[currency]))
        console.log(data);
    },[currency])
    console.log(data);
    return data
}

export default UseCurrencyInfo
