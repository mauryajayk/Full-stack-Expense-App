const form =
  document.getElementById(
    "expense-form"
  );

const list =
  document.getElementById(
    "expenses"
  );

form.addEventListener(
  "submit",
  async (e) => {
    e.preventDefault();

    const expense = {
      amount:
        document.getElementById(
          "amount"
        ).value,
      description:
        document.getElementById(
          "description"
        ).value,
      category:
        document.getElementById(
          "category"
        ).value
    };

    await fetch(
      "http://localhost:3000/expenses",
      {
        method: "POST",
        headers: {
          "Content-Type":
            "application/json"
        },
        body:
          JSON.stringify(
            expense
          )
      }
    );

    form.reset();
    getExpenses();
  }
);

async function getExpenses() {
  const response =
    await fetch(
      "http://localhost:3000/expenses"
    );

  const expenses =
    await response.json();

  list.innerHTML = "";

  expenses.forEach(
    (expense) => {
      const li =
        document.createElement(
          "li"
        );

      li.innerHTML = `
        ${expense.amount}
        - ${expense.description}
        - ${expense.category}
        <button onclick="deleteExpense(${expense.id})">
          Delete
        </button>
      `;

      list.appendChild(li);
    }
  );
}

async function deleteExpense(id) {
  await fetch(
    `http://localhost:3000/expenses/${id}`,
    {
      method: "DELETE"
    }
  );

  getExpenses();
}

getExpenses();