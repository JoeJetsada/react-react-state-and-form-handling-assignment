import React, { useState } from "react";

function ProductForm() {
  const [name,setName] = useState("");
  const [image,setImage] = useState("");
  const [price,setPrice] = useState("");
  const [description,setDescription] = useState("");
  const [email,setEmail] = useState("");
  const [errors, setErrors] = useState({});

    function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function validateForm() {
    let newErrors = {};
    if (!name) {
      newErrors.name = "Name is required.";
    }
    if (!image) {
      newErrors.image = "Image URL is required.";
    }
    if (!price) {
      newErrors.price = "Price is required.";
    } else if (price && price < 0) {
      newErrors.price = "Price cannot be less than 0.";
    }
    if (!description) {
      newErrors.description = "Description is required.";
    }
    if (!email) {
      {
        newErrors.email = "Email is required.";
      }
    } else if (!isValidEmail(email)) {
      newErrors.email = "Invalid email format.";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (validateForm() !== 0) {
      return;
    }

    let newFormData = {
      name: name,
      image: image,
      price: price,
      description: description,
      email: email,
    };

    alert(JSON.stringify(newFormData));

    setName("");
    setImage("");
    setPrice("");
    setDescription("");
    setEmail("");
    setErrors({});
  }

  return (
    <form className="post-form" onSubmit={handleSubmit}>
      <h1>Create Product Form</h1>
      <div className="input-container">
        <label>
          Name
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Enter name here"
            onChange={(e) => {setName(e.target.value)}}
            value={name}
          />
        </label>
      </div>
      <div className="input-container">
        <label>
          Image Url
          <input
            id="image"
            name="image"
            type="text"
            placeholder="Enter image url here"
            onChange={(e) => {setImage(e.target.value)}}
            value={image}
          />
        </label>
      </div>
      <div className="input-container">
        <label>
          Price
          <input
            id="price"
            name="price"
            type="number"
            placeholder="Enter price here"
            onChange={(e) => {setPrice(e.target.value)}}
            value={price}
          />
        </label>
      </div>
      <div className="input-container">
        <label>
          Description
          <textarea
            id="description"
            name="description"
            type="text"
            placeholder="Enter description here"
            onChange={(e) => {setDescription(e.target.value)}}
            value={description}
            rows={4}
            cols={30}
          />
        </label>
      </div>
      <div className="input-container">
        <label>
          User's email
          <input
            id="email"
            name="email"
            type="email"
            placeholder="Enter your email here"
            onChange={(e) => {setEmail(e.target.value)}}
            value={email}
          />
        </label>
      </div>
      <div className="form-actions">
        <button type="submit">Create</button>
      </div>
    </form>
  );
}

export default ProductForm;
