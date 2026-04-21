// импортируем кнопку
import Button from "../ui/Button";
// импортируем ExpenseDate
import ExpenseDate from "./ExpenseDate";
// подключаем стили карточки 
import styles from "./ExpenseItem.module.css";

const ExpenseItem = (props) => {
  return (
    // общая коробка для одного расхода
    <div className={styles["expense-item"]}>
      {/* выводим тайтл покупки  */}
      <h2 className={styles["expense-item__description"]}>
        {props.expense.title}
      </h2>
      {/* выводим цену и дописываем валюту сом */}
      <div className={styles["expense-item__price"]}>
        {props.expense.price} KGS
      </div>
      {/* вставляем компонент даты и передаем ему саму дату через пропсы */}
      <ExpenseDate date={props.expense.date} />
    </div>
  );
};

export default ExpenseItem;
