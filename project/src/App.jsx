import React from "react"
import { createBrowserRouter, RouterProvider } from "react-router-dom"

function App() {
  const routes = createBrowserRouter([
    // As rotas ficarão aqui
  ])

  return (
    <>
      <RouterProvider router={routes} />
    </>
  )
}

export default App
