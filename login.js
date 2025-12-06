const form = document.getElementById("loginForm");
const msg = document.querySelector(".msg");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value;
  const senha = document.getElementById("senha").value;

  const response = await fetch("http://localhost:3000/api/auth/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ email, senha })
  });

  const data = await response.json();

  if (response.ok) {
    msg.style.color = "green";
    msg.innerText = "Login realizado com sucesso!";
  } else {
    msg.style.color = "red";
    msg.innerText = data.message || "Erro no login";
  }
});
