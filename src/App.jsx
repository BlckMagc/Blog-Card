import './App.css';
import blogPhoto from './assets/blogphoto.jpg';
import { ArrowRight } from  'lucide-react';


function App() {

  return (
    <div className='blog-container'>
      <img src={blogPhoto} alt='Modern Living Space' className='blog-image'/>
      <div className='blog-content'>
        <h2>Interior</h2>
        <h1>Top 5 Living Room Inspirations</h1>
        <p>Curated vibrants colors for your living, make it pop & calm in the same time.</p>
        <a href='#' className='read-more'>
          Read more
          <ArrowRight className='arrow-icon'/>
        </a>
      </div>
    </div>
  )
}

export default App
