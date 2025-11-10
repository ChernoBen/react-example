import type { BalanceProps } from "../../models/intercaces/BalanceProps/BalanceProps";
import React, { useState } from 'react';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faDollar } from "@fortawesome/free-solid-svg-icons";
import './Balance.css';
import Button from "../Button/Button";
import { formatMoney } from "../../utils/utils";


const Balance = ({ emitMovement, currentBalance }: BalanceProps) => {
    const [renderInputForm, setRenderInputForm] = useState<boolean>(false);
    const [isFormValid, setIsFormValid] = useState<boolean>(false);
    const [inputName, setInputName] = useState<string>('');
    const [inputValue, setInpuValue] = useState<string>('');

    const handleRenderInputForm = () => setRenderInputForm(!false);

    const hideInputForm = () => {
        setRenderInputForm(false);
        setIsFormValid(true);
        setInputName('');
        setInpuValue('');

    }

    const formSubmitHandler = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();//evitar que a pagina seja recarregada apos submit
        if (inputName.trim().length === 0 || inputValue.trim().length === 0) {
            setIsFormValid(false);
            return;
        }
        hideInputForm();
        emitMovement({ name: inputName, value: inputValue, type: 'input' });
    }

    const handleInputNameForm = (event: React.FormEvent<HTMLInputElement>) => {
        const eventTarget = event.currentTarget as HTMLInputElement;
        const eventName = eventTarget.value;
        if (inputValue.trim().length > 0) {
            setIsFormValid(true);
        } else {
            setIsFormValid(false);
        }
        setInputName(eventName);
    }

    const handleInputValueForm = (event: React.FormEvent<HTMLInputElement>) => {
        const eventTarget = event.currentTarget as HTMLInputElement;
        const eventValue = eventTarget.value;
        if (inputValue.trim().length > 0) {
            setIsFormValid(true);
        } else {
            setIsFormValid(false);
        }
        setInpuValue(eventValue);
    }

    return (
        <div>
            <div className='balance_container'>
                <div className='balance_card'>
                    <header className='balance_header'>
                        <FontAwesomeIcon icon={faDollar} color='#7af1a7' size='2x' />
                    </header>
                    <h2>Saldo</h2>
                    <h3>{currentBalance > 0 ? formatMoney(String(currentBalance)) : 'R$ 0'}</h3>
                    {!renderInputForm && (
                        <Button
                            action={handleRenderInputForm}
                            title='Entrada'
                            priority='input'
                        />
                    )}
                    {renderInputForm === true && (
                        <form onSubmit={formSubmitHandler}>
                            <div className={`input_form_container ${!isFormValid ? 'invalid' : ''}`}>
                                <input type='text' placeholder='nome' className='balance_input' value={inputName} onChange={handleInputNameForm} />
                                <input type='text' placeholder='valor' className='balance_input' value={inputValue} onChange={handleInputValueForm} />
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

export default Balance;