// достаем хук useState из реакта, чтобы наше приложение могло запоминать данные
import { useState } from "react";
// импортруем стили как объект, чтобы классы не конфликтовали с другими файлами
import styles from "./App.module.css";
// импортируем компонент Expenses
import Expenses from "./components/expenses/Expenses";
// импортируем компонент NewExpenses
import NewExpenses from "./components/newExepnses/NewExpenses";

// массив с готовыми данными 
const DUMMY_EXPENSES = [
  {
    id: 1,
    title: "Cola",
    price: 100,
    date: new Date(2025, 1, 12),
  },
  {
    id: 2,
    title: "Carpet",
    price: 2500,
    date: new Date(2026, 10, 9),
  },
  {
    id: 3,
    title: "Sofa",
    price: 10330,
    date: new Date(2024, 3, 6),
  },
];

function App() {
  // создаем переменную expenses для данных и функцию setExpenses, чтобы их менять
  const [expenses, setExpenses] = useState(DUMMY_EXPENSES);

  // эта функция сработает, когда мы заполним форму и нажмем "добавить"
  const addExpenseHandler = (expense) => {
    // берем новую трату и приклеиваем её в начало массива к остальным
    setExpenses([expense, ...expenses]);
  };

  return (
    <div className={styles.App}>
      {/* кидаем функцию добавления вниз в NewExpenses, чтобы он мог вернуть нам новую покупку */}
      <NewExpenses onAdd={addExpenseHandler} />
      {/* отдаем весь список трат в Expenses для отрисовки на экране */}
      <Expenses expenses={expenses} />
    </div>
  );
}

// экспортируем главный компонент, чтобы его можно было запустить 
export default App;
