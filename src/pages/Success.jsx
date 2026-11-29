import logo from '../../images/iteration-1-images/logo.svg'
export default function Success({ order }) {
    return (
        <main className="success-hero">
            <div className="success-hero-icerik">
                <img className="success-hero-logo" src={logo} alt="Teknolojik Yemekler" />
                <h1 className="success-slogan">
                    <span className="basari-slogan-vurgu">lezzetin yolda</span>
                    <span className="basari-slogan-baslik">SİPARİŞ ALINDI</span>
                </h1>


            </div>
            <section className="basari-siparis-detaylari">
                <h2 className="basari-pizza-adi">Position Absolute Acı Pizza</h2>
                <p className="basari-detay-satiri">
                    <span className="basari-detay-etiketi">Boyut:</span>{" "}
                    <strong className="basari-detay-degeri">{order.size}</strong>
                </p>
                <p className="basari-detay-satiri">
                    <span className="basari-detay-etiketi">Hamur:</span>{" "}
                    <strong className="basari-detay-degeri">{order.dough}</strong>
                </p>
                <p className="basari-detay-satiri">
                    <span className="basari-detay-etiketi">Ek Malzemeler:</span>{" "}
                    <strong className="basari-detay-degeri">{order.ingredients.join(", ")}</strong>
                </p>

            </section>
            <section className="basari-siparis-ozeti">
                <h2 className="basari-bolum-basligi">Sipariş Toplamı</h2>
                <p className="basari-ozet-satiri">
                    <span>Seçimler:</span>
                    <strong>{order.ingredientPrice}₺</strong>
                </p>
                <p className="basari-ozet-toplam-satiri">
                    <span>Toplam:</span>
                    <strong>{order.totalPrice}₺</strong>
                </p>
            </section>

        </main>
    )
}