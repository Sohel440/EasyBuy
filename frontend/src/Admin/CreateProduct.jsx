import React, { useEffect, useState } from "react";
import "../AdminStyles/CreateProduct.css";
import PageTitle from "../components/PageTitle";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useDispatch, useSelector } from "react-redux";
import { createAdminProduct } from "../features/admin/adminThunk";
import {toast} from 'react-toastify'; 
import { removeErrors, removeSuceess } from "../features/admin/admin.slice";

const CreateProduct = () => {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [image, setImage] = useState([]);
  const [imagePreview , setImagePreview] = useState([]);
  const dispatch =useDispatch();
  const {loading , success , error} = useSelector(state=>state.admin);
  const categories = ['glass', 'shirt','mobile','dress','tv'];

  useEffect(()=>{
    if(success){
      toast.success('User created successfully', {position:'top-center',autoClose:3000});
      dispatch(removeSuceess());
      setName('');
      setPrice('');
      setDescription('');
      setCategory('');
      setStock('');
      setImage([]);
      setImagePreview([]);

    }
  },[dispatch ,success])
  useEffect(()=>{
    if(error){
      toast.error(error, {position:'top-center',autoClose:3000});
      dispatch(removeErrors());
    }
  },[dispatch ,error])


  const handleImage = (e)=>{
 
  
   const files = Array.from( e.target.files);
   setImage([]);
   setImagePreview([]);

   files.forEach((file)=>{
       const reader = new FileReader();
       reader.onload = ()=>{
          if(reader.readyState === 2){
            setImage((prev)=>[ ...prev, reader.result] );
            setImagePreview((prev)=>[ ...prev, reader.result] );
          }
       }
       reader.readAsDataURL(file)
   })

  //   console.log(image);
  }
   console.log(image);
  const handleSubmit = (e)=>{
    e.preventDefault();
    const myData = new FormData();
    myData.set('name', name);
    myData.set('price',price);
    myData.set('description',description);
    myData.set('stock',stock);
    myData.set('category',category);
    image.forEach((img)=>{
        myData.append('image',img);
    })
     console.log([...myData]);
     dispatch(createAdminProduct(myData));
     
  }
  console.log(name , stock , description, price , category);
  return (
    <>
      <PageTitle title={"Create product"} />
      <Navbar />
      <div className="create-product-container">
        <h1>Create Product</h1>
        <form
          className="product-form"
          onSubmit={handleSubmit}
          encType="multipart/form-data"
        >
          <input
            required
            className="form-input"
            type="text"
            name="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            id=""
            placeholder="Enter product Name"
          />
          <input
            required
            className="form-input"
            type="number"
            name="price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            id=""
            placeholder="Enter product Price"
          />
          <input
            required
            className="form-input"
            type="text"
            name="description"
            id=""
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Enter product Description"
          />
          <select
            id=""
            className="form-select"
            name="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">Choose a category</option>
            {categories.map((ct,index) => (
              <option value= {ct} key={index}>
                {ct.toUpperCase()}
              </option>
            ))}
          </select>
          <input
            type="number"
            name="stock"
            value={stock}
            onChange={(e) => setStock(e.target.value)}
            className="form-input"
            placeholder="Enter Product Stock"
            required
          />
          <div className="file-input-container">
            <input
              name="image"
              type="file"
              accept="image/*"
              className="form-input-file"
              multiple
              onChange={handleImage}
            />
          </div>
          <div className="image-preview-container">
            {imagePreview.map((img, index) => (
              <img
                src={img}
                key={index}
                alt="Image"
                className="image-preview"
              />
            ))}
          </div>
          <img src="" alt="" />
          <button className="submit-btn">{loading ? 'Creating...':'Create'}</button>
        </form>
      </div>

      <Footer />
    </>
  );
};

export default CreateProduct;
