export const copyText = (result, setIsNotify, text) => {
	const letters = result.flat();
	const input = letters.map(char => {
		return (
			`<span style="color:${char.color}">${char.symbol}</span>`
		);
	});

	navigator.clipboard.writeText(input.join(''))
		.then(() => {
			setIsNotify(text);
		})
		.catch(err => {
			console.log('Error!');
		});
}