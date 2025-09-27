import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import Auth from './components/Auth';
import Movies from './components/Movies';
import Showtimes from './components/Showtimes';
import Booking from './components/Booking';
import Payment from './components/Payment';

function App() {
  return (
    <Router>
      <Switch>
        <Route path="/auth" component={Auth} />
        <Route path="/movies" component={Movies} />
        <Route path="/showtimes" component={Showtimes} />
        <Route path="/booking" component={Booking} />
        <Route path="/payment" component={Payment} />
        <Route path="/" exact component={Movies} />
      </Switch>
    </Router>
  );
}

export default App;