import React, { use } from 'react';
import { updateProfile } from 'firebase/auth';
import { AuthContext } from '../../Auth/AuthContex/AuthContex';
import Swal from 'sweetalert2';


const UpdateProfile = () => {
    const { user } = use(AuthContext);
    console.log(user);

    const handleUpdate = (e) => {
        e.preventDefault();
        const name = e.target.name.value;
        const image = e.target.image.value;

        const update = {
            displayName: name,
            photoURL: image
        }
        console.log(update);

        updateProfile(user, update)
            .then(() => {
                Swal.fire({
                    position: 'top-right',
                    title: "Update",
                    icon: "success",
                    draggable: true,
                    timer: 1000
                });
            })
            .catch(err => {
                console.log(err.message);
            })
    }

    return (
        <>
            <h1 className='text-center text-xs md:text-2xl text-lime-600'>Here Update your Profile name and image</h1>
            <div className='flex justify-center items-center'>
                <form onSubmit={handleUpdate}>
                    <fieldset className="fieldset">
                        <label className="label">Enter your name</label>
                        <input type="text" name='name' className="input" placeholder="Name" />
                        <label className="label">Image URL</label>
                        <input type="text" name='image' className="input" placeholder="Image URL" />
                        <button className="btn btn-xs sm:btn-sm md:btn-md lg:btn-lg xl:btn-xl">Update</button>
                    </fieldset>
                </form>
            </div>
        </>
    );
};

export default UpdateProfile;