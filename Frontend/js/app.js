const userForm = document.getElementById("userForm");
const result = document.getElementById("result");

userForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const userData = {
    firstName: document.getElementById("firstName").value,
    lastName: document.getElementById("lastName").value,
    mobile: document.getElementById("mobile").value,
    age: Number(document.getElementById("age").value),
  };

  try {
    const response = await fetch("http://localhost:3000/api/users", {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify(userData),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "خطا در ثبت کاربر");
    }

    console.log("API Response:", data);

    result.textContent = "کاربر با موفقیت ثبت شد ✅";

    userForm.reset();
  } catch (error) {
    console.error("API Error:", error);

    result.textContent = "خطا در ثبت کاربر ❌";
  }
});
