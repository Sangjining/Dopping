

import { Outlet } from 'react-router-dom'
import Header from '../../container/header/Header'
import Footer from '../../container/footer/Footer'
import Main from '../main/Main'

const MainLayout = () => {
  return (
    <div>
      <Header />
      <Main>
        <Outlet />
      </Main>
      <Footer />
    </div>
  )
}

export default MainLayout
