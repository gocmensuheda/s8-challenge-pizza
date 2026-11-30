import logo from '../../images/iteration-1-images/logo.svg'
import { Link } from 'react-router-dom'

function SiteHeader() {
  return (
    <header>
      <img src={logo} alt="Teknolojik Yemekler" />
      <nav aria-label="Ana menü">
        <ul>
          <li>
            <Link to="/">Anasayfa</Link>
          </li>
          <li>
            <Link to="/#secenekler">Seçenekler</Link>
          </li>
          <li>
            <a href="#siparis-olustur" className="active">Sipariş Oluştur</a>
          </li>
        </ul>
      </nav>
    </header>
  )
}

export default SiteHeader
