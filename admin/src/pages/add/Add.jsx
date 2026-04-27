import React, { useState } from 'react'
import './add.css'
import { assets } from '../../assets/assets'
import axios from "axios"
import { toast } from 'react-toastify'
const Add = ({ url }) => {
    const [image, setimage] = useState(false);
    const [data, setdata] = useState({
        name: "", description: "", price: "", category: "Salad"
    });

    const onChangehandler = (event) => {
        const name = event.target.name;
        const value = event.target.value;
        setdata(data => ({ ...data, [name]: value }))
    }

    const onsubmithandler = async (event) => {
        // event.preventDefault();
        const formdata = new FormData();
        formdata.append("name", data.name)
        formdata.append("description", data.description)
        formdata.append("price", Number(data.price))
        formdata.append("category", data.category)
        formdata.append("image", image)
        console.log(formdata);

        const response = await axios.post(`${url}/api/food/add`, formdata);
        if (response.data.success) {
            setdata({
                name: "", description: "", price: "", category: "Salad"
            })
            setimage(false)
            toast.success(response.data.message)
        }
        else {
            toast.error(response.data.message)
        }
    }

    return (
        <div className='add'>
            <form onSubmit={onsubmithandler} className='flex-col'>
                <div className='addimageupload flex-col'>
                    <p>Upload Image</p>
                    <label htmlFor="image">
                        <img src={image ? URL.createObjectURL(image) : assets.upload_area} alt="" />
                    </label>
                    <input onChange={(e) => setimage(e.target.files[0])} type="file" id='image' hidden required />
                </div>
                <div className='addproductname flex-col'>
                    <p>Product Name</p>
                    <input onChange={onChangehandler} value={data.name} type="text" name='name' placeholder='Type Here' />
                </div>
                <div className='addproductdescription flex-col'>
                    <p>Product Description</p>
                    <textarea onChange={onChangehandler} value={data.description} name="description" rows="6" placeholder='Write Content Here' required></textarea>
                </div>
                <div className="addcategoryprice">
                    <div className="addcategory flex-col">
                        <p>Product Category</p>
                        <select onChange={onChangehandler} name="category">
                            <option value="Salad">Salads</option>
                            <option value="Rolls">Rolls</option>
                            <option value="Desert">Desert</option>
                            <option value="Sandwich">Sandwich</option>
                            <option value="Cake">Cake</option>
                            <option value="Pure Veg">Pure Veg</option>
                            <option value="Pasta">Pasta</option>
                            <option value="Noodles">Noodles</option>
                        </select>
                    </div>
                    <div className="addprice flex-col">
                        <p>Product Price</p>
                        <input onChange={onChangehandler} value={data.price} type="number" name="price" id="" placeholder='Rs.200' />
                    </div>
                </div>
                <button type='submit' className='addbtn'>ADD</button>
            </form>
        </div>
    )
}

export default Add