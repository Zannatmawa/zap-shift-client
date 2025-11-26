import React from 'react'
import { useForm } from 'react-hook-form'
import useAuth from '../../../hooks/useAuth';
import { Link, useLocation, useNavigate } from 'react-router';
import SocialLogin from '../SocialLogin/SocialLogin';
import axios from 'axios';

const Register = () => {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const { registerUser, updateUser } = useAuth();
    const location = useLocation();
    const navigate = useNavigate();

    const handleRegistration = (data) => {
        console.log(data.photo[0]);
        const profileImg = data.photo[0]
        registerUser(data.email, data.password)
            .then(res => {
                console.log(res.user)
                //store the ig and get the photo url         
                const formData = new FormData();
                formData.append('image', profileImg);
                const imageAPIURL = `https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_image_host}`
                axios.post(imageAPIURL, formData)
                    .then(res => {
                        console.log(res.data.data.url)
                        //update user profile
                        const userProfile = {
                            displayName: data.name,
                            photoURL: res.data.data.url,
                        }
                        updateUser(userProfile)
                            .then(() => {
                                console.log('first');
                                navigate(location.state || '/')
                            })
                            .catch(err => {
                                console.log(err)
                            })
                    })
            })
            .catch(err => {
                console.log(err)
            })

    }
    //Marufa@33 {email: 'jannatul@gmail.com', password: 'Marufa@33'}
    return (
        <div className="card bg-base-100 w-full mx-auto max-w-sm shrink-0 shadow-2xl">
            <h3 className='text-3xl text-center'> Welcome back!</h3>
            <p className=' text-center'>Please Register</p>
            <form className='card-body' onSubmit={handleSubmit(handleRegistration)}>
                <fieldset className="fieldset">
                    {/* name */}
                    <label className="label">Name</label>
                    <input type="text" {...register('name', { required: true })} className="input" placeholder="Name" />
                    {errors.name?.type === 'required' && <p className='text-red-500'>Name is required!</p>}
                    {/* photo */}
                    <label className="label">Photo</label>
                    <input type="file" {...register('photo', { required: true })} className="file-input" placeholder="Yout Photo" />
                    {errors.photo?.type === 'required' && <p className='text-red-500'>Photo is required!</p>}
                    {/* email */}
                    <label className="label">Email</label>
                    <input type="email" {...register('email', { required: true })} className="input" placeholder="Email" />
                    {errors.email?.type === 'required' && <p className='text-red-500'>Email is required!</p>}
                    {/* password */}
                    <label className="label">Password</label>
                    <input type="password" {...register('password', {
                        required: true,
                        minLength: 8,
                        pattern: /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/

                    })} className="input" placeholder="Password" />
                    {errors.password?.type === 'required' && <p className='text-red-500'>Password is required!</p>}
                    {errors.password?.type === 'minLength' && <p className='text-red-500'>Password must be 6 character!</p>}
                    {errors.password?.type === 'pattern' && <p className='text-red-500'>must contain at least one uppercase letter. Must contain at least one lowercase letter!</p>}

                    <div><a className="link link-hover">Forgot password?</a></div>
                    <button className="btn btn-neutral mt-4">Register</button>
                </fieldset>
                <p>Already Registered? <Link className='text-blue-400 underline' to="/login">Login</Link></p>
            </form>
            <SocialLogin />
        </div>
    )
}

export default Register