import './App.css';
import { useState } from 'react';
import Header from './components/Header/Header';
import type { Movement } from './models/intercaces/movement/Movement';
import FinanceControl from './components/FinanceControl/FinanceControl';
import Movements from './components/Movements/Movements';
import { formatMoney } from './utils/utils';

function App() {
  const [currentBalance, setCurrentBalance] = useState<number>(0);
  const [currentExpenses, setCurrentExpenses] = useState<number>(0);
  const [movementItems, setMovementItems] = useState<Array<Movement>>([]);

  const setNewMovement = (movement: Movement) => {
    if (movement) {
      setMovementItems((prevMovement) => {
        const movements = [...prevMovement];
        movements.unshift({
          name: movement.name,
          value: formatMoney(movement.value),
          type: movement.type,
          id: Math.random().toString()
        });
        return movements;
      });
      if (movement.type === 'input') {
        setCurrentBalance((prevBalance) => prevBalance + Number(movement.value));
      }
      if (movement.type === 'output') {
        setCurrentExpenses((prevExpense) => prevExpense + Number(movement.value));
        if (currentBalance > 0) {
          setCurrentBalance((prevBalance) => prevBalance - Number(movement.value));
        }
      }
    }
  }
  return (
    <div>
      <Header />
      <FinanceControl balance={currentBalance} expenses={currentExpenses} handleSetMovement={setNewMovement} />
      <Movements movementsList={movementItems} />
    </div>
  );
}

export default App
