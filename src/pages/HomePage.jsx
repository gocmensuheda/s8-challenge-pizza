import { Link } from "react-router-dom";
import logo from "../../images/iteration-1-images/logo.svg";
import food1 from "../../images/iteration-2-images/pictures/food-1.png";
import food2 from "../../images/iteration-2-images/pictures/food-2.png";
import food3 from "../../images/iteration-2-images/pictures/food-3.png";
import SiteFooter from "../components/SiteFooter.jsx";

const categories = [
  { iconNumber: 1, label: "YENİ! Kore" },
  { iconNumber: 2, label: "Pizza" },
  { iconNumber: 3, label: "Burger" },
  { iconNumber: 4, label: "Kızartmalar" },
  { iconNumber: 5, label: "Fast Food" },
  { iconNumber: 6, label: "Gazlı İçecek" },
];

const menuCategories = [
  { iconNumber: 1, label: "Ramen" },
  { iconNumber: 2, label: "Pizza" },
  { iconNumber: 3, label: "Burger" },
  { iconNumber: 4, label: "French fries" },
  { iconNumber: 5, label: "Fast Food" },
  { iconNumber: 6, label: "Soft drinks" },
];

const menuProducts = [
  { id: "terminal-pizza", name: "Terminal Pizza", image: food1, rating: "4.9", reviews: 200, price: 60 },
  { id: "position-absolute-pizza", name: "Position Absolute Acı Pizza", image: food2, rating: "4.9", reviews: 928, price: 85 },
  { id: "use-effect-burger", name: "useEffect Tavuklu Burger", image: food3, rating: "4.9", reviews: 462, price: 75 },
];

function HomePage() {
  return (
    <div className="home-page">
      <header className="home-hero">
        <div className="home-hero-icerik">
          <div className="home-baslik">
            <img className="home-logo" src={logo} alt="Teknolojik Yemekler" />
          </div>

          <section className="home-slogan-alani" aria-label="Ana slogan">
            <p className="home-slogan-etiketi">fırsatı kaçırma</p>
            <h1 className="home-slogan">
              KOD ACIKTIRIR
              <br />
              PİZZA, DOYURUR
            </h1>
            <Link to="/OrderPage" className="home-aciktim-btn">
              ACIKTIM
            </Link>
          </section>
        </div>
      </header>

      <main className="home-main-content">
        <section
          className="home-categories"
          id="secenekler"
          aria-label="Yemek kategorileri"
        >
          <ul className="home-categories-list">
            {categories.map((category) => (
              <li className="home-category-item" key={category.iconNumber}>
                <img
                  src={
                    new URL(
                      `../../images/iteration-2-images/icons/${category.iconNumber}.svg`,
                      import.meta.url,
                    ).href
                  }
                  alt=""
                />
                <span>{category.label}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="home-campaigns" aria-label="Kampanyalar">
          <article className="home-campaign-card home-campaign-card--featured">
            <div className="home-campaign-content">
              <h2>Özel Lezzetus</h2>
              <p>Position:Absolute Acı Burger</p>
              <Link to="/OrderPage" className="home-campaign-button">
                SİPARİŞ VER
              </Link>
            </div>
          </article>

          <div className="home-campaign-column">
            <article className="home-campaign-card home-campaign-card--burger">
              <div className="home-campaign-content">
                <h3>
                  Hackathlon
                  <br />
                  Burger Menü
                </h3>
                <Link to="/OrderPage" className="home-campaign-button">
                  SİPARİŞ VER
                </Link>
              </div>
            </article>

            <article className="home-campaign-card home-campaign-card--courier">
              <div className="home-campaign-content">
                <h3>
                  <span className="home-campaign-red">Çooooook</span> hızlı
                  <br />
                  npm gibi kurye
                </h3>
                <Link to="/OrderPage" className="home-campaign-button">
                  SİPARİŞ VER
                </Link>
              </div>
            </article>
          </div>
        </section>

        <section className="home-menu" aria-labelledby="home-menu-title">
          <div className="home-menu-content">
            <p>en çok paketlenen menüler</p>
            <h2 id="home-menu-title">Acıktıran Kodlara Doyuran Lezzetler</h2>
          </div>

          <section className="home-foods" aria-label="Menü kategorileri">
            <ul className="home-foods-list">
              {menuCategories.map((category) => (
                <li
                  className={
                    category.iconNumber === 2
                      ? "home-food-item home-food-item--active"
                      : "home-food-item"
                  }
                  key={category.iconNumber}
                >
                  <img
                    src={
                      new URL(
                        `../../images/iteration-2-images/icons/${category.iconNumber}.svg`,
                        import.meta.url,
                      ).href
                    }
                    alt=""
                  />
                  <span>{category.label}</span>
                </li>
              ))}
            </ul>
          </section>
        </section>

        <section className="home-menu-cards" aria-label="Popüler ürünler">
          {menuProducts.map((product) => (
            <article className="home-menu-card" key={product.id}>
              <img src={product.image} alt={product.name} />
              <h3>{product.name}</h3>
              <div className="home-card-information">
                <p>{product.rating}</p>
                <p>({product.reviews})</p>
                <p>{product.price}₺</p>
              </div>
            </article>
          ))}
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}

export default HomePage;
