function getSlots(DateOfExaminationRow, ScheduleRow, courseName) {
	const examinationText = DateOfExaminationRow.getElementsByTagName("td")[1].innerHTML
	const scheduleText = ScheduleRow.getElementsByTagName("td")[1].innerHTML
	const findStandard = examinationText.match(/\b[EF]([1-5][AB]|[7])\b/g)
	const slots = []
	if (findStandard != null) {
		for (i in findStandard){
			let slot = findStandard[i]
			console.log(slot)
			console.log(slot.length)
			if (slot.length > 2){
				findStandard[i] = slot[0] + slot[1] + "-" + slot[2]
			}
		}
		return findStandard
	}
	if (examinationText.toLowerCase().includes("special day")||examinationText.toLowerCase().includes("særlig eksamensdag")) {return [courseName]}
	if (scheduleText.includes("January") || scheduleText.includes("Januar")) {slots.push("January")}
	if (scheduleText.includes("June") || scheduleText.includes("Juni")) {slots.push("June")}
	if (scheduleText.includes("July") || scheduleText.includes("Juli")) {slots.push("July")}
	if (scheduleText.includes("August")) {slots.push("August")}

	if (slots.length < 1) {console.log("Couldn't find exam date")}
	return slots
}