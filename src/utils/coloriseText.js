export const colorizeText = (text, activeType, setResult) => {
	function colorize(text) {
		let result = text.split("");
		const outText = result.map((char) => {
			let color =
				activeType === "grey"
					? `rgb(${randomColor(activeType)})`
					: `rgb(${randomColor(activeType)}, ${randomColor(
						activeType
					)}, ${randomColor(activeType)})`;
			return { color: color, symbol: char };
		});

		setResult((prev) => {
			return [outText];
		});
	}

	function randomColor(type = "default") {
		switch (type) {
			case "pastel":
				return Math.floor(Math.random() * 75) + 180;
			case "neon":
				return Math.floor(Math.random() * 100) + 155;
			case "grey":
				const tempColor = Math.floor(Math.random() * 255) + 1;
				return `${tempColor}, ${tempColor}, ${tempColor}`;
			default:
				return Math.floor(Math.random() * 255) + 1;
		}
	}

	colorize(text);
}