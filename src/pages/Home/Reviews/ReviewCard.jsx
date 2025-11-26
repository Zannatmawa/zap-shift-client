import React from 'react'
import { FaStar, FaTruck } from 'react-icons/fa6'

const ReviewCard = ({ review }) => {
    const { userName, review: testimonials, user_photoURL } = review
    return (
        <div className="card w-80 bg-base-100 shadow-md p-4">
            <div className="flex items-center gap-3">
                <img
                    src={user_photoURL}
                    alt="User"
                    className="w-14 h-14 rounded-full object-cover"
                />

                <div>
                    <h3 className="font-semibold text-lg">{userName}</h3>
                    <div className="flex text-yellow-400">
                        <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
                    </div>
                </div>
            </div>

            <p className="text-sm text-gray-600 mt-3">
                {testimonials}
            </p>

            <p className="text-xs text-gray-400 mt-2">Reviewed: Nov 23, 2025</p>
        </div>
    )
}

export default ReviewCard