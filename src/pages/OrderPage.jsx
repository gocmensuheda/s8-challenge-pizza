import OrderForm from '../components/OrderForm.jsx'
import PizzaDetails from '../components/PizzaDetails.jsx'
import SiteHeader from '../components/SiteHeader.jsx'
import SiteFooter from '../components/SiteFooter.jsx'

function OrderPage({ onOrderSuccess }) {
  return (
    <div className="order-page">
      <SiteHeader />
      <main id="siparis-olustur">
        <PizzaDetails />
        <OrderForm onOrderSuccess={onOrderSuccess} />
      </main>
      <SiteFooter />
    </div>
  )
}

export default OrderPage
