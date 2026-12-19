
document.getElementById("quizForm").addEventListener("submit", function(event) {
  event.preventDefault();

  let answers = {
    q1: "a",
    q2: "b",
    q3: "b",
    q4: "a",
    q5: "a"
  };

  let score = 0;

  for (let question in answers) {
    let selected = document.querySelector(
      'input[name="' + question + '"]:checked'
    );

    if (selected && selected.value === answers[question]) {
      score++;
    }
  }

  document.getElementById("result").textContent =
    "You scored " + score + " out of 5!";
});

