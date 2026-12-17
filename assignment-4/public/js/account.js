let accountForm = document.getElementById("accountForm");

accountForm.addEventListener("submit", async function (event) {
  event.preventDefault();

  let message = document.getElementById("accountError");
  let account = {
    email: document.getElementById("email").value.trim(),
    password: document.getElementById("password").value
  };

  if (document.getElementById("name")) {
    account.name = document.getElementById("name").value.trim();
  }

  try {
    let response = await fetch(accountForm.action, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(account)
    });
    let data = await response.json();

    if (!response.ok) {
      message.textContent = data.error;
      document.getElementById("password").value = "";
      return;
    }

    if (account.name) {
      window.location.href = "/login";
    } else {
      window.location.href = "/cart";
    }
  } catch (error) {
    message.textContent = "Could not reach the server.";
  }
});
