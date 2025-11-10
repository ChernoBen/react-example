import { useState } from 'react';
import type { ExpenseProps } from '../../models/intercaces/ExpenseProps/ExpenseProps';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPercent } from "@fortawesome/free-solid-svg-icons";
import Button from '../Button/Button';
import './Expense.css';
import { formatMoney } from '../../utils/utils';


const Expense = ({ emitMovement, currentExpenses, currentBalance }: ExpenseProps) => {
    const [renderInputForm, setRenderInputForm] = useState<boolean>(false);
    const [isFormValid, setIsFormValid] = useState<boolean>(true);
    const [inputName, setInputName] = useState<string>('');
    const [inputValue, setInputValue] = useState<string>('0');

    const handleRenderInputForm = () => setRenderInputForm(!false);

    const hideInputForm = () => {
        setRenderInputForm(false);
        setIsFormValid(true);
        setInputName('');
        setInputValue('0');

    }

    const formSubmitHandler = (event:React.FormEvent<HTMLFormElement>)=>{
        event.preventDefault(); // 
        if (inputName.trim().length === 0 ||inputValue.trim().length === 0){
            setIsFormValid(false);
            return;
        }
        if (currentBalance >= Number(inputValue)){
            hideInputForm();
            emitMovement({
                name:inputName,
                value:inputValue,
                type:'output'
            });
        }else{
            setIsFormValid(false);
        }
    }

    const handlerInputNameForm = (event:React.FormEvent<HTMLInputElement>)=>{
        const eventTarget = event.currentTarget as HTMLInputElement;
        const eventName = eventTarget.value;
        if (eventName.trim().length > 0){
            setIsFormValid(true);
        }else{
            setIsFormValid(false);
        }
        setInputName(eventName);
    }

    const handlerInputValueForm = (event:React.FormEvent<HTMLInputElement>)=>{
        const eventTarget = event.currentTarget as HTMLInputElement;
        const eventValue = eventTarget.value;
        if (eventValue.trim().length > 0){
            setIsFormValid(true);
        }else{
            setIsFormValid(false);
        }
        setInputValue(eventValue);
    }

    return (
        <div>
            <div className='expense_container'>
                <div className='expense_card'>
                    <header className='expense_header'>
                        <FontAwesomeIcon icon={faPercent} color='#e43f4d' size='2x'/>
                    </header>
                        <h2> Despesas </h2>
                        <h3>
                            {currentExpenses > 0 ? formatMoney(String(currentExpenses)) : 'R$ 0'}
                        </h3>
                        {!renderInputForm &&(
                            <Button
                            title='Saída'
                            priority='output'
                            disable={currentBalance===0}
                            action={handleRenderInputForm}
                            />
                        )}
                        {renderInputForm &&(
                            <form onSubmit={formSubmitHandler}>
                                <div className={`input_form_container ${!isFormValid ? 'invalid':''}`}>
                                    <input type='text' placeholder='Nome' className='expense_input' value={inputName} onChange={handlerInputNameForm} />
                                    <input type='text' placeholder='Valor' className='expense_input' value={inputValue} onChange={handlerInputValueForm} />
                                </div>
                                <div className='actions_form_buttons_container'>
                                    <Button
                                    title='Adicionar'
                                    priority='input'
                                    type='submit'
                                    />
                                    <Button
                                    title='Cancelar'
                                    priority='output'
                                    action={hideInputForm}
                                    />
                                </div>
                            </form>
                        )}
                </div>
            </div>
        </div>
    );
}

export default Expense;