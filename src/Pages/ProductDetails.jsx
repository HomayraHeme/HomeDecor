import React from 'react';
import { Link, useParams } from 'react-router';
import useProducts from '../Hooks/useProducts';
import { updatedList } from '../Utils/LocalStorage';

const ProductDetails = () => {
    const { id } = useParams();
    const { products, loading } = useProducts();
    const product = products.find(p => String(p.id) === id)

    if (loading) return <p>loading....</p>

    const { name, image, category, price, description } = product

    // const handleAddToWishList = () => {
    //     const existingList = JSON.parse(localStorage.getItem('wishList'))

    //     let updatedList = []


    //     if (existingList) {
    //         const isDuplicate = existingList.some(p => p.id === product.id)
    //         // product.quantity = product.quantity + 1
    //         if (isDuplicate) return alert('sorry vai')
    //         updatedList = [...existingList, product]
    //     } else {
    //         updatedList.push(product)
    //     }
    //     localStorage.setItem('wishList', JSON.stringify(updatedList))


    // }

    return (
        <div className="card bg-base-100 border shadow-sm  ">
            <figure className='h-84 overflow-hidden'>
                <img className='w-full object-cover'
                    src={image}
                    alt="Shoes" />
            </figure>
            <div className="card-body">
                <h2 className="card-title"> {name}</h2>
                <p>{description}</p>
                <p>category: {category}</p>
                <p>Price: ${price}</p>
                <div className="card-actions justify-end">
                    <button onClick={() => updatedList(product)} className="btn btn-outline">Add to Wish List</button>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;