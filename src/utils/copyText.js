export const copyText = (result, setIsNotify, text) => {
	const htmlContent = result.map(char =>
		`<span style="color:${char.color}">${char.symbol}</span>`
	).join('');

	const plainText = result.map(char => char.symbol).join('');

	const htmlBlob = new Blob([htmlContent], { type: "text/html" });
	const textBlob = new Blob([plainText], { type: "text/plain" });

	const data = [new ClipboardItem({
		"text/html": htmlBlob,
		"text/plain": textBlob,
	})];

	navigator.clipboard.write(data)
		.then(() => {
			setIsNotify(text);
		})
		.catch(err => {
			console.error('Copy failed', err);
			navigator.clipboard.writeText(plainText)
				.then(() => setIsNotify(text))
				.catch(e => console.error('Fallback copy failed', e));
		});
}