function inject(examText, examRow) {
	let newRow = document.createElement("tr")
	let nameBox = document.createElement("td")
	newRow.appendChild(nameBox)
	let disclaimer = document.createElement("div")
	if (language == "English") {
		nameBox.innerHTML = "<label> Exam date* </label>"
		disclaimer.innerHTML = "Added by a 3rd party extension. <br> Make sure to check https://eksamensplan.dtu.dk/ for accurate data"
	}
	else if (language == "Dansk") {
		nameBox.innerHTML = "<label> Eksamens dato* </label>"
		disclaimer.innerHTML = "Tilføjet af en 3. part extension. <br> Tjek https://eksamensplan.dtu.dk/ for mere præcis data"
	}
	disclaimer.style.display = "none"
	disclaimer.style.position = "absolute"
	disclaimer.style.backgroundColor = "white"
	disclaimer.style.border = "1px black solid"
	disclaimer.style.padding = "2px"
	nameBox.onmouseenter = function () {
		disclaimer.style.display = "block"
	}
	nameBox.onmouseleave = function () {
		disclaimer.style.display = "none"
	}
	nameBox.appendChild(disclaimer)
	let valueBox = document.createElement("td")
	valueBox.innerHTML = examText
	newRow.appendChild(valueBox)
	examRow.parentElement.insertBefore(newRow, examRow)
}