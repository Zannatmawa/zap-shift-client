import React, { use } from 'react'
import { Autoplay, EffectCoverflow, Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import ReviewCard from './ReviewCard'


const Reviews = ({ reviewsPromise }) => {
    const reviews = use(reviewsPromise)
    return (
        <div className='my-24'>
            <div className='text-center'>
                <h3 className='text-3xl font-bold my-8 text-center'>Review</h3>
                <p className='mb-24'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Omnis aliquid quos quas veritatis incidunt dignissimos optio culpa nobis quisquam. Laboriosam velit sed temporibus magni at suscipit exercitationem. </p>
            </div>
            <Swiper
                loop={true}
                effect={'coverflow'}
                grabCursor={true}
                centeredSlides={true}
                slidesPerView={3}
                pagination={true}
                coverflowEffect={{
                    rotate: 30,
                    stretch: '50%',
                    depth: 200,
                    scale: 0.75,
                    modifier: 1,
                    slideShadows: true,
                }}
                autoplay={{
                    delay: 2000,
                    disableOnInteraction: false,
                }}

                modules={[Pagination, EffectCoverflow, Autoplay]}
                className='mySwiper'
            >
                {
                    reviews.map(review =>
                        <SwiperSlide key={review.id}>
                            <ReviewCard review={review}></ReviewCard>
                        </SwiperSlide>
                    )
                }
            </Swiper>
        </div>
    )
}

export default Reviews