import footerLogo from "../../images/iteration-2-images/footer/logo-footer.svg";
import locationIcon from "../../images/iteration-2-images/footer/icons/icon-1.png";
import emailIcon from "../../images/iteration-2-images/footer/icons/icon-2.png";
import phoneIcon from "../../images/iteration-2-images/footer/icons/icon-3.png";

const instagramPhotoNumbers = [0, 1, 2, 3, 4, 5];

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer-content">
        <section className="site-footer-contact" aria-label="İletişim bilgileri">
          <img
            className="site-footer-logo"
            src={footerLogo}
            alt="Teknolojik Yemekler"
          />
          <ul className="site-footer-contact-list">
            <li>
              <img src={locationIcon} alt="" />
              <span>341 Londonderry Road, Istanbul Türkiye</span>
            </li>
            <li>
              <img src={emailIcon} alt="" />
              <span>aciktim@teknolojikyemekler.com</span>
            </li>
            <li>
              <img src={phoneIcon} alt="" />
              <span>+90 216 123 45 67</span>
            </li>
          </ul>
        </section>

        <section className="site-footer-menu" aria-labelledby="site-footer-menu-title">
          <h2 id="site-footer-menu-title">Sıcacık Menüler</h2>
          <ul>
            <li>Terminal Pizza</li>
            <li>5 Kişilik Hackathlon Pizza</li>
            <li>useEffect Tavuklu Pizza</li>
            <li>Beyaz Console Frosty</li>
            <li>Testler Geçti Mutlu Burger</li>
            <li>Position Absolute Acı Burger</li>
          </ul>
        </section>

        <section className="site-footer-instagram" aria-labelledby="site-footer-instagram-title">
          <h2 id="site-footer-instagram-title">Instagram</h2>
          <ul>
            {instagramPhotoNumbers.map((number) => (
              <li key={number}>
                <img
                  src={new URL(
                    `../../images/iteration-2-images/footer/insta/li-${number}.png`,
                    import.meta.url,
                  ).href}
                  alt=""
                />
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className="site-footer-bottom">
        <p>© 2023 Teknolojik Yemekler.</p>
      </div>
    </footer>
  );
}

export default SiteFooter;
