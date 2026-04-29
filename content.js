//Get course info
const courseName = document.URL.replace("https://kurser.dtu.dk/course/", "")
const lists = Array.from(document.getElementsByTagName("td"))
const DateOfExaminationRow = lists.find(elm => elm.innerHTML.includes("Date of examination") || elm.innerHTML.includes("Eksamensplacering")).parentElement
const positionTarget = DateOfExaminationRow.getElementsByTagName("td")[1].innerHTML
const ScheduleRow = lists.find(elm => elm.innerHTML.includes("Schedule")||elm.innerHTML.includes("Skemaplacering")).parentElement
const courseSchedules = ScheduleRow.getElementsByTagName("td")[1].innerHTML.replace("<br>", "").trim().replace(" og ", " and ").split(" and ")
let examPositions = []
for (const i in courseSchedules) {
	let examPosition = ""
	if (positionTarget.includes("Special day") || positionTarget.includes("Særlig eksamensdag")) {
		examPosition = courseName
	} else if (positionTarget.includes("3-week") || positionTarget.includes("3-ugersperioden")) {
		examPosition = courseSchedules[i]
	} else if (positionTarget.split(", ")[i].length == 3) {
		examPosition = positionTarget.split(", ")[i][0] + positionTarget.split(", ")[i][1] + "-" + positionTarget.split(", ")[i][2]
	} else {
		throw new Error("Special examination")
	}
	if (examPosition == "Januar") examPosition = "January"
	examPositions.push(examPosition)
}
//Figure out what name to look up


//Get exam date info
let examText = ""
let request = new XMLHttpRequest();
request.open("GET", "https://student.dtu.dk/en/exam/exam-dates", true); //Exam dates page
request.onload = () => {
	const doc = new DOMParser().parseFromString(request.responseText, 'text/html');
	const dropdowns = doc.getElementsByClassName("o-accordion__item")
	for (let i in examPositions) {
		const examPosition = examPositions[i]
		loopDrop:
		for (const dropdown of dropdowns) {//Different exam periods
			const rows = dropdown.getElementsByTagName("tr")
			if (
				(dropdown.id.includes("summer") && examPosition[0] == "E") || //Ignore re exams
				(dropdown.id.includes("August") && examPosition[0] == "F")
			) continue
			for (const row of rows) {
				if (row == rows[0]) continue //Skip header
				const columns = row.getElementsByTagName("td")
				const position = columns[1].innerHTML
				if (position.includes(examPosition) && !(position.includes("(re-exam)") || position.includes("(reeksamen)"))) {
					const dateElements = columns[0].childNodes
					let date = ""
					for (const dateElement of dateElements) {
						if (dateElement.nodeName == "#text") date += dateElement.data.trim()
						if (dateElement.nodeName == "SPAN") date += dateElement.innerHTML
					}
					date = date.replace("&nbsp;", "").trim()
					let year = date.slice(-4)
					let ddmm = date.replace(year, "").trim()
					examText += ddmm + "-" + year
					if (examPositions.length >1) examText += " for " + examPosition

					break loopDrop
				}
			}
		}
		if (parseInt(i) + 1 != examPositions.length) examText += " , "
	}

	let newRow = document.createElement("tr")
	let nameBox = document.createElement("td")
	nameBox.innerHTML = "<label> Exam date* </label>"
	newRow.appendChild(nameBox)
	let disclaimer = document.createElement("div")
	disclaimer.innerHTML = "Added by a 3rd party extension. <br> Make sure to check https://eksamensplan.dtu.dk/ for accurate data"
	disclaimer.style.display = "none"
	disclaimer.style.position = "absolute"
	disclaimer.style.backgroundColor = "white"
	disclaimer.style.border = "1px black solid"
	disclaimer.style.padding = "2px"
	nameBox.onmouseenter = function(){
		disclaimer.style.display = "block"
	}
	nameBox.onmouseleave = function(){
		disclaimer.style.display = "none"
	}
	nameBox.appendChild(disclaimer)
	let valueBox = document.createElement("td")
	valueBox.innerHTML = examText
	newRow.appendChild(valueBox)
	DateOfExaminationRow.parentElement.insertBefore(newRow, DateOfExaminationRow)
	

}
request.send()



	