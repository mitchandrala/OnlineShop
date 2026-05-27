// import React from 'react'

import { Button } from "@mantine/core"
import { FaArrowLeft } from "react-icons/fa";
import { Link } from "react-router-dom";
import ROUTES from "../api/routes";
import { useAppSelector } from "../redux/hooks/hooks";


const PageNotFound = () => {
  const {user} = useAppSelector((state)=> state.auth);
  return (
    <div className='h-150 flex items-center justify-center flex-col gap-5'>
      <div className="text-8xl">404</div>
      <h5 className="text-3xl text-center">Sorry, the page can't be found</h5>
      <h3 className="w-100 text-center">
        The page you were looking for appears to have been moved, deleted, or does not exist.
      </h3>
      {user && <Link to={ROUTES.HOME}><Button radius={20} leftSection={<FaArrowLeft />}>Back to Home</Button></Link>}
    </div>
  )
}

export default PageNotFound
