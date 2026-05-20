async function getDate(slots, callback) {
	//Get exam date info
	let examText = ""
	let request = new XMLHttpRequest();
	request.open("GET", "https://student.dtu.dk/en/exam/exam-dates", true); //Exam dates page
	request.onload = () => {
		const doc = new DOMParser().parseFromString(request.responseText, 'text/html');
		const dropdowns = doc.getElementsByClassName("o-accordion__item")
		for (let i in slots) {
			const examPosition = slots[i]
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
						if (slots.length > 1) examText += " for " + examPosition

						break loopDrop
					}
				}
			}
			if (parseInt(i) + 1 != slots.length) examText += " , "
		}

		callback(examText)
	}
	request.send()
	
}