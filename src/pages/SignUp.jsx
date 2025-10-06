import React from 'react'
import SignUpForm from '../Components/SignUpForm'
import { useNavigate } from 'react-router-dom'
import { createUserWithEmailAndPassword } from 'firebase/auth'
import { auth } from '../config/firebase'
import Swal from 'sweetalert2'

const SignUp = () => {
  const navigate = useNavigate();

  const registerUser = (values) => {
    createUserWithEmailAndPassword(auth, values.email, values.password)
      .then((userCredential) => {
        const user = userCredential.user;
        console.log(user);

        Swal.fire({
          toast: true,
          position: 'top-end', 
          icon: 'success',
          title: 'Account Created!',
          text: 'Redirecting to login...',
          showConfirmButton: false,
          timer: 3500,
          timerProgressBar: true,
          background: '#f9f9f9',
          color: '#333',
          customClass: {
            popup: 'custom-toast' 
          }
        });

        setTimeout(() => {
          navigate('/login');
        }, 3500);
      })
      .catch((error) => {
        console.log(error);

        Swal.fire({
          toast: true,
          position: 'top-end',
          icon: 'error',
          title: 'Error!',
          text: error.message,
          showConfirmButton: false,
          timer: 3000,
          background: '#fff0f0',
          color: '#d33',
          customClass: {
            popup: 'custom-toast'
          }
        });
      });
  };

  return (
    <div>
      <SignUpForm registerUser={registerUser} />
    </div>
  );
};

export default SignUp;
