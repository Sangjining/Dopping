// src/pages/Main/MainLayout.jsx

import { Outlet } from 'react-router-dom'
import Header from '../../container/header/Header'
import Footer from '../../container/footer/Footer'

const MainLayout = () => {
  return (
    <div>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default MainLayout
