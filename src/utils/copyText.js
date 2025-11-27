export const copyText = (input) => {
	const letters = input.flat();
	const result = letters.map(char => {
		return (
			`<span style="color:${char.color}">${char.symbol}</span>`
		);
	});

	navigator.clipboard.writeText(result.join(''))
		.then(() => {
			alert('Text has been copied!')
		})
		.catch(err => {
			console.log('Error!');
		});
}