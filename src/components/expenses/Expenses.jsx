// импортируем карточку
import Card from "../ui/Card";
// импортируем ExpenseItem
import ExpenseItem from "./ExpenseItem";
// стили 
import styles from "./Expenses.module.css";

const Expenses = (props) => {
  return (
    // передаем в card туда стили через className
    <Card className={styles["expenses"]}>
      {/* проходимся циклом map по массиву расходов */}
      {props.expenses.map((el) => {
        // для каждого элемента массива создаем компонент ExpenseItem
        // key нужен реакту для оптимизации, чтобы он не запутался в элементах
        return <ExpenseItem key={el.id} expense={el} />;
      })}
    </Card>
  );
};

export default Expenses;
