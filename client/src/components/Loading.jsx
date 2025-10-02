import React, { useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'

const Loading = () => {
  const navigate = useNavigate()
  const { search } = useLocation()
  const query = new URLSearchParams(search)
  const nextUrl = query.get('next') || 'my-orders' // default to /my-orders

  console.log("nextUrl:", nextUrl) // check in console

  useEffect(() => {
    const timer = setTimeout(() => {
      // Remove any leading slashes to avoid double slashes
      navigate(`/${nextUrl.replace(/^\/+/, '')}`)
    }, 5000)

    return () => clearTimeout(timer) // cleanup
  }, [nextUrl, navigate])

  return (
    <div className="flex flex-col justify-center items-center h-screen">
      <div className="animate-spin rounded-full h-24 w-24 border-4 border-gray-300 border-t-primary"></div>
      <p className="mt-4 text-gray-600">Redirecting...</p>
    </div>
  )
}

export default Loading
