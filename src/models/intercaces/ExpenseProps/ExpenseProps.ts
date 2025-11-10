import type { Movement } from "../movement/Movement";


export interface ExpenseProps{
    emitMovement: (movement: Movement)=>void;
    currentExpenses: number;
    currentBalance: number;
}