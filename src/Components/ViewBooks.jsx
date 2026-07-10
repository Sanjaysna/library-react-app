import React, { useState } from 'react'
import Navbar from './Navbar'

const ViewBooks = () => {

    const [data] = useState([
        {
            "title": "The Alchemist",
            "author": "Paulo Coelho",
            "category": "Fiction",
            "price": 399,
            "cover": "https://picsum.photos/200/300?random=1"
        },
        {
            "title": "Atomic Habits",
            "author": "James Clear",
            "category": "Self Help",
            "price": 550,
            "cover": "https://picsum.photos/200/300?random=2"
        },
        {
            "title": "Clean Code",
            "author": "Robert C. Martin",
            "category": "Programming",
            "price": 799,
            "cover": "https://picsum.photos/200/300?random=3"
        },
        {
            "title": "The Pragmatic Programmer",
            "author": "Andrew Hunt",
            "category": "Programming",
            "price": 899,
            "cover": "https://picsum.photos/200/300?random=4"
        },
        {
            "title": "Harry Potter and the Philosopher's Stone",
            "author": "J. K. Rowling",
            "category": "Fantasy",
            "price": 499,
            "cover": "https://picsum.photos/200/300?random=5"
        },
        {
            "title": "Think and Grow Rich",
            "author": "Napoleon Hill",
            "category": "Business",
            "price": 350,
            "cover": "https://picsum.photos/200/300?random=6"
        }
    ]);

    return (
        <div>
            <Navbar />

            <div className="container mt-4">
                <div className="row g-3">

                    {data.map((value, index) => {
                        return (
                            <div
                                className="col-12 col-sm-6 col-md-4 col-lg-3"
                                key={index}
                            >
                                <div className="card h-100">
                                    <img
                                        src={value.cover}
                                        className="card-img-top"
                                        alt={value.title}
                                        style={{ height: "300px", objectFit: "cover" }}
                                    />

                                    <div className="card-body">
                                        <h5 className="card-title">{value.title}</h5>
                                        <p className="card-text">
                                            <strong>Author:</strong> {value.author}
                                        </p>
                                        <p className="card-text">
                                            <strong>Category:</strong> {value.category}
                                        </p>
                                        <h5 className="text-success">₹{value.price}</h5>

                                        <button className="btn btn-primary w-100">
                                            ADD TO CART
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )
                    })}

                </div>
            </div>
        </div>
    )
}

export default ViewBooks