import React from 'react';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import { useRouteError } from 'react-router';

const ErrorPage = () => {
    const error = useRouteError();

    return (
        <>
            <Navbar></Navbar>
            <div>{error.message}</div>
            <Footer></Footer>
        </>
    );
};

export default ErrorPage;