import React from 'react'
import LoginForm from '../Components/LoginForm'
import { useNavigate } from 'react-router-dom'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { auth } from '../config/firebase'
import Swal from 'sweetalert2'

const Login = () => {
  const navigate = useNavigate();

  const signInUser = (values) => {
    signInWithEmailAndPassword(auth, values.email, values.password)
      .then((userCredential) => {
        const user = userCredential.user;
        console.log(user);

        Swal.fire({
          toast: true,
          position: 'top-end',
          icon: 'success',
          title: 'Login Successful!',
          text: 'Redirecting to your dashboard...',
          showConfirmButton: false,
          timer: 3000,
          timerProgressBar: true,
          background: '#f9f9f9',
          color: '#333',
          customClass: {
            popup: 'custom-toast'
          }
        });

        setTimeout(() => {
          navigate('/nav');
        }, 3000);
      })
      .catch((error) => {
        console.log(error);

        Swal.fire({
          toast: true,
          position: 'top-end',
          icon: 'error',
          title: 'Login Failed!',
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
      <LoginForm signInUser={signInUser} />
    </div>
  );
};

export default Login;
