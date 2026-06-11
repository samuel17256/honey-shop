import Hero from './components/Hero';
import Layout from './components/layout/Layout';
import Background from '/image.png'
import { useTheme } from './context/ThemeContext'
import Mission from './components/Mission';
import Product from './components/Product';
import Testimonials from './components/Testimonials';
import Gallery from './components/Gallery';
import NewsLetter from './components/NewsLetter';
import HoneyTypes from './components/HoneyTypes';

function App() {
  const { theme } = useTheme()

  return (
    <div
      className={`min-h-screen w-full bg-cover bg-center bg-no-repeat bg-[#f7f3f0] dark:bg-[#f8f7f6] transition-colors duration-300 ${theme}`}
      style={{ backgroundImage: `url(${Background})` }}
    >
      <Layout>
        <Hero />
        <Mission />
        <Product />
        <Testimonials />
        <Gallery />
        <NewsLetter />
        <HoneyTypes />
      </Layout>
    </div>
  )
}

export default App;