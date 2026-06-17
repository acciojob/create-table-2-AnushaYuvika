function createTable() {
    //Write your code here
    const rn = prompt("Input number of rows");
	const cn = prompt("Input number of columns");

	if (isNaN(rn) || isNaN(cn)) {
		return;
	}
	
	if (rn <= 0 || cn <= 0) {
		alert("Enter positive numbers");
		return;
	}

	for (let i=0; i<rn; i++) {
		const row = document.createElement("tr");
		for (let j=0; j<=cn; j++) {
			const cell = document.createElement("td");
			cell.textContent = `Row-${i} Column-${j}`;

			row.appendChild(cell);
		}

		document.getElementById("myTable").appendChild(row);
	}
}



