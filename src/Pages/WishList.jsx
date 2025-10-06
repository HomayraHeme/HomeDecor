import React, { useState } from 'react';
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { loadWished, removeFromWishedList } from '../Utils/LocalStorage';

const WishList = () => {

    const [sortOrder, setSortOrder] = useState([]);

    const [wishList, setWishList] = useState(() => loadWished())


    if (!wishList.length) return <p>No data Availavle</p>



    const handelRemove = (id) => {
        removeFromWishedList(id)
        // for ui instand update
        setWishList(prev => prev.filter(p => p.id !== id))





    }

    // generate chart data

    const totalsByCategory = {}
    wishList.forEach(product => {
        const category = product.category

        totalsByCategory[category] = (totalsByCategory[category] || 0) + product.price

    })
    const chartData = Object.keys(totalsByCategory).map(category => ({ category, total: totalsByCategory[category] }))


    const sortedItem = (() => {
        if (sortOrder === 'price-asc') {
            return [...wishList].sort((a, b) => a.price - b.price)
        } else if (sortOrder === 'price-desc') {
            return [...wishList].sort((a, b) => b.price - a.price)
        } else {
            return wishList
        }
    })()


    return (
        <div className='space-y-6'>
            <div className='flex justify-between py-5 items-center'>
                <h1 className='text-3xl font-semibold'>WishList {' '}<span className='text-sm text-gray-500'>({sortedItem.length} )Products Found</span></h1>



                <label className='form-control w-full max-w-xs'>
                    <select className='select select-bordered' value={sortOrder} onChange={e => setSortOrder(e.target.value)}>
                        <option value='none'>Sort by Price</option>
                        <option value='price-asc'>Low-&gt;High</option>
                        <option value='price-desc'>High -&gt; Low</option>
                    </select>
                </label>
            </div>


            <div className='space-y-3'>
                {
                    sortedItem.map(p => <div className="card card-side bg-base-100 shadow-sm">
                        <figure>
                            <img className='w-40 h-28 object-cover'
                                src={p.image}
                                alt="Movie" />
                        </figure>
                        <div className="card-body">
                            <h2 className="card-title">{p.name}</h2>
                            <p className='text-base-content/70'>{p.category}</p>
                        </div>
                        <div className='pr-4 flex items-center gap-3'>
                            <div className='font-semibold'>${p.price}</div>
                            <div className="card-actions justify-end">
                                <button onClick={() => handelRemove(p.id)} className="btn btn-outline">Remove</button>
                            </div>
                        </div>
                    </div>)
                }

            </div>
            {/* chart */}
            <div className='space-y-3'>
                <h3 className='text-xl font-semibold'>Wishlist Summary </h3>
                <div className='bg-base-100 border rounded-xl p-4 h-80'>
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart

                            data={chartData}

                        >
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="category" />
                            <YAxis />
                            <Tooltip />
                            <Legend />

                            <Bar dataKey="total" fill="#82ca9d" />
                        </BarChart>
                    </ResponsiveContainer>


                </div>

            </div>

        </div>
    );
};

export default WishList;

