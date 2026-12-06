import React, { useEffect } from 'react'
import Heading from '../components/Re-UsableCom/Heading'
import Container from '../components/Re-UsableCom/Container'
import useCart from '../zustand/cart'
import useAuth from '../zustand/auth'
import { Link } from 'react-router-dom'
import Products from '../components/Re-UsableCom/Products'

export default function Cart() {
 
  const CartData = useCart(s=>s.CartData)
  const ispending = useCart(s=>s.ispending)

  return (
    <Container>
        <Heading title='Cart' user />
           {!ispending && !CartData.length ? (
        <div className="flex items-center justify-center flex-col gap-4">
          <div className="text-2xl font-bold text-center mt-16">
            {" "}
            Your WishList Is Empty{" "}
          </div>
          <Link
            to={"/shop"}
            className="text-lg font-black p-3 text-white rounded-2xl bg-blue-500"
          >
            {" "}
            Go To Shopping{" "}
          </Link>
        </div>
      ) : (
        <Products productsData={CartData} isPendding={ispending} />
      )}
    </Container>
  )
}
