import React, { useEffect, useState } from 'react'
import './list.css'
import axios from 'axios'
import { toast } from 'react-toastify'
const List = ({ url }) => {


    const [list, setlist] = useState([]);

    const fetchlist = async () => {
        const response = await axios.get(`${url}/api/food/list`);
        if (response.data.success) {
            setlist(response.data.data)
        }
        else {
            toast.error('Error')
        }
    }

    const removefood = async (foodid) => {
        const response = await axios.post(`${url}/api/food/remove`, { id: foodid })
        await fetchlist();
        if (response.data.success) {
            toast.success(response.data.message);
        }
        else {
            toast.error('Error');
        }
    }

    useEffect(() => {
        fetchlist();
    }, [])

    return (
        <div className='list add flex-col'>
            <p>FOOD LIST</p>
            <div className="listtable">
                <div className="listtableformat title">
                    <b>Image</b>
                    <b>Name</b>
                    <b>Category</b>
                    <b>Price</b>
                    <b>Action</b>
                </div>
                {list.map((item, index) => {
                    return (
                        <div key={index} className='listtableformat'>
                            <img src={`${url}/images/` + item.image} alt="" />
                            <p>{item.name}</p>
                            <p>{item.category}</p>
                            <p>Rs. {item.price}</p>
                            <p onClick={() => removefood(item._id)} className='cursor'>X</p>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

export default List