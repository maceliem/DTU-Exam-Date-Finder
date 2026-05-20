if (document.URL.includes("kurser.dtu.dk")) {
	//Get course info
	const courseName = document.URL.replace("https://kurser.dtu.dk/course/", "")
	const lists = Array.from(document.getElementsByTagName("td"))
	const DateOfExaminationRow = lists.find(elm => elm.innerHTML.includes("Date of examination") || elm.innerHTML.includes("Eksamensplacering")).parentElement
	const positionTarget = DateOfExaminationRow.getElementsByTagName("td")[1].innerHTML
	const ScheduleRow = lists.find(elm => elm.innerHTML.includes("Schedule") || elm.innerHTML.includes("Skemaplacering")).parentElement
	const courseSchedules = ScheduleRow.getElementsByTagName("td")[1].innerHTML.replace("<br>", "").trim().replace(" og ", " and ").split(" and ")
	let examPositions = []

	//Figure out what language the page is
	const langaugeButton = document.getElementsByClassName("pull-right")[0]
	let language = "English"
	if (langaugeButton.innerHTML.includes("English")) language = "Dansk"

	const slots = getSlots(DateOfExaminationRow, ScheduleRow, courseName)
	getDate(slots, function (examText) {
		inject(examText, DateOfExaminationRow)
	})
}

