import React from "react";
import ExpenseForm from "./ExpenseForm";
import styles from "./NewExpense.module.css";
import Card from "../ui/Card";

//импортируем реакт ExpenseForm стили и карточку

const NewExpenses = (props) => {
  // эта функция принимает данные из формы 
  const getExpenseHandler = (expense) => {
    // создаем новый объект с данными из формы
    const expenseWithId = {
      ...expense,
      id: Math.random().toString(), // генерим рандомный айдишник для реакта
    };
    // отправляем готовый объект в App
    props.onAdd(expenseWithId);
  };

  return (
    // оборачиваем форму в Card
    <Card className={styles["new-expense"]}>
      {/* передаем функцию getExpenseHandler вниз в форму под именем onGet */}
      <ExpenseForm onGet={getExpenseHandler} />
    </Card>
  );
};

export default NewExpenses;
