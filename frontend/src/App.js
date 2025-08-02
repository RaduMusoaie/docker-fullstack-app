import './App.css';
import "primereact/resources/themes/saga-blue/theme.css";
import "primereact/resources/primereact.min.css";
import "primeicons/primeicons.css";
import EmployeeManager from './components/EmployeeList';

function App() {
  return (
    <div className="App">
      <EmployeeManager />
    </div>
  );
}

export default App;
