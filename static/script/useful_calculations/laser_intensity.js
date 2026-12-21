// Peak intensity of a CW Gaussian laser beam (misc.html).

function calc1() {
	const powerValue = parseFloat(document.getElementById("calc1-power").value);
	const radius_mm = parseFloat(document.getElementById("calc1-radius").value);
	
	const inputPowerUnit = document.querySelector('input[name="calc1-power-input-unit"]:checked').value;
	const outputPowerUnit = document.querySelector('input[name="calc1-power-output-unit"]:checked').value;
	const areaUnit = document.querySelector('input[name="calc1-area-unit"]:checked').value;
	document.getElementById("calc1-result-label").innerHTML = `Peak power density [${outputPowerUnit}/${areaUnit.replace('^2', '<sup>2</sup>')}]:`;
  
	if (isBad(powerValue) || isBad(radius_mm) || radius_mm <= 0) {
		document.getElementById("calc1-result").textContent = "—";
		return;
	}
	
	let powerW;
	if (inputPowerUnit == 'W') {
		powerW = powerValue;
	} else if (inputPowerUnit == 'mW') {
		powerW = powerValue * 1e-3;
	} else if (inputPowerUnit == 'uW') {
		powerW = powerValue * 1e-6;
	} else if (inputPowerUnit == 'nW') {
		powerW = powerValue * 1e-9;
	}

	let power;
	if (outputPowerUnit == 'mW') {
		power = powerW * 1e3;
	} else if (outputPowerUnit == 'W') {
		power = powerW;
	} else if (outputPowerUnit == 'kW') {
		power = powerW * 1e-3;
	}

	let radius;
	if (areaUnit == 'mm^2') {
		radius = radius_mm;
	} else if (areaUnit == 'cm^2') {
		radius = radius_mm*1e-1;
	} else if (areaUnit == 'm^2') {
		radius = radius_mm*1e-3;
	}

	const area = Math.PI * radius * radius;
	const density = 2 * power / area;
	
	document.getElementById("calc1-result").textContent = Number(density.toPrecision(3));
}
