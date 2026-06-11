import Footer from './Footer';
import Navbar from './Navbar';

interface LayoutProps {
  children?: React.ReactNode;
}


const Layout = ({children}: LayoutProps) => {
  return (
    <div>
      <Navbar />
      <main className="pt-20">
        {children}
      </main>
      <Footer />
    </div>
  )
}

export default Layout;