import React from "react";
import styles from "./ExpenseDate.module.css";
// импортируем реакт и стили


const ExpenseDate = (props) => {
  // вытаскиваем дату из пропсов,
  const expenseDate = props.date;

  // вытаскиваем год в цифрах 
  const year = expenseDate.getFullYear();
  // превращаем месяц в слово на англ
  const month = expenseDate.toLocaleString("en-US", { month: "long" });
  // вытаскиваем число в формате двух цифр
  const day = expenseDate.toLocaleString("en-US", { day: "2-digit" });

  return (
    // стиль для всей даты с классом из css-модуля
    <div className={styles["expense-date"]}>
      {/* выводим число, месяц и год в разные контейнеры*/}
      <div className={styles["expense-date__day"]}>{day}</div>
      <div className={styles["expense-date__month"]}>{month}</div>
      <div className={styles["expense-date__year"]}>{year}</div>
    </div>
  );
};

export default ExpenseDate;
