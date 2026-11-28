import OrderForm from '../components/OrderForm.jsx'
import PizzaDetails from '../components/PizzaDetails.jsx'
import SiteHeader from '../components/SiteHeader.jsx'

function OrderPage({ onOrderSuccess }) {
  return (
    <>
      <SiteHeader />
      <main id="siparis-olustur">
        <PizzaDetails />
        <OrderForm onOrderSuccess={onOrderSuccess} />
      </main>
    </>
  )
}

export default OrderPage
