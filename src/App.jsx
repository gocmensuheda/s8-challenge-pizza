import './App.css'
import HomePage from './pages/HomePage.jsx'
import { BrowserRouter, Switch, Route } from "react-router-dom";
import OrderPage from './pages/OrderPage.jsx'
import { useState } from 'react'
import Success from './pages/Success.jsx'

function App() {

  const [order, setOrder] = useState(null);

  const handleOrderSuccess = (responseData) => {
    setOrder(responseData);
  };

  return (
    <BrowserRouter>
      <Switch>
        <Route exact path="/" component={HomePage} />
        <Route
          path="/OrderPage"
          render={() => (
            <OrderPage onOrderSuccess={handleOrderSuccess} />
          )}
        />
        <Route
          path="/Success"
          render={() => <Success order={order} />}
        />
      </Switch>
    </BrowserRouter>
  )
}

export default App
