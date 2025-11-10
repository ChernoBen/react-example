import type { FinanceControlProps } from '../../models/intercaces/FinanceControlProps/FinanceControlProps';
import type { Movement } from '../../models/intercaces/movement/Movement';
import Balance from '../Balance/Balance';
import Expense from '../Expense/Expense';
import './FinanceControl.css';


const FinanceControl = ({ handleSetMovement, balance, expenses }: FinanceControlProps) => {
    const receiveNewMovement = (movement: Movement) => {
        if (movement) {
            handleSetMovement(movement);
        }
    }

    return (
        <div className='container_finances'>
            <Balance emitMovement={receiveNewMovement} currentBalance={balance}/>
            <Expense emitMovement={receiveNewMovement} currentExpenses={expenses} currentBalance={balance}/>
        </div>
    )
}

export default FinanceControl;