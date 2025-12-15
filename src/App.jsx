import './App.css'
import { Header, Footer } from './components';
import { AllRoute } from './routes/allroute';
function App() {
  return (
    <>
      <div>
        <Header />
        <AllRoute />
        <Footer />
      </div>
    </>
  )
}
export default App;
