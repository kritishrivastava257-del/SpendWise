const expenseData = {
  labels: ["Food", "Travel", "Shopping", "Bill"],
  datasets: [
    {
      data: [3000, 1500, 2500, 1000],
    },
  ],
};

const ctx = document.getElementById("expenseChart");
new Chart(ctx, {
  type: "doughnut",
  data: expenseData,
});

const incomeExpenseData = {
  labels: ["October", "November", "December"],
  datasets: [
    {
      label: "Income",
      data: [10000, 12000, 11000],
      backgroundColor: "#3B82F6",
    },
    {
      label: "Expense",
      data: [7000, 8500, 8200],
      backgroundColor: "#F43F5E",
    },
  ],
};

const bar=document.getElementById("incomeExpenseChart")
new Chart(bar,{
    type:"bar",
    data:incomeExpenseData,
})
