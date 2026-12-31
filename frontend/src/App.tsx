import Sidebar from './pages/sidebar/Sidebar.tsx';
import Stock from './pages/stock/Stock.tsx';
import Sales from './pages/sales/Sales.tsx';
import "./App.css";

function App(){

return(<>
        <div className="content">
        <Sidebar />
        <main className="side-page">
          <Sales />
        </main>
       </div>
      </>);
}
export default App;