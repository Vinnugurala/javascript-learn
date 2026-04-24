const userInput = document.getElementById("Charactor");
const checkButton = document.getElementById("submitBtn");
const resultText = document.getElementById("answerText");

function getDataType(inputValue) {
	let value = inputValue.trim();
	let smallValue = value.toLowerCase();

	if (value === "") {
		return "Data type: empty input";
	} else if (smallValue === "true" || smallValue === "false") {
		return "Data type: boolean";
	} else if (smallValue === "null") {
		return "Data type: object (null)";
	} else if (smallValue === "undefined") {
		return "Data type: undefined";
	} else if (!isNaN(value)) {
		return "Data type: number";
	} else {
		// If it does not match any above, treat as text.
		return "Data type: string";
	}
}

function showAnswer() {
	let type = getDataType(userInput.value);
	resultText.textContent = type;
}

checkButton.addEventListener("click", showAnswer);

userInput.addEventListener("keydown", function (event) {
	if (event.key === "Enter") {
		showAnswer();
	}
});
