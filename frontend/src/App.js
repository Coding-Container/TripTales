import {Switch, Route,withRouter} from 'react-router-dom'

import Login from './Login'
import Signup from './Signup'
import TripPlanner from './TripPlanner'
import ProtectedRoute from './ProtectedRoute'
import NotFound from './NotFound'

const App = () => (
  <>
    <Switch>
      <Route exact path="/signup" component={Signup} />
      <Route exact path="/login" component={Login} />
      <ProtectedRoute exact path="/" component={TripPlanner} />

      <Route component={NotFound} />
    </Switch>
  </>
  
)

export default withRouter(App)
