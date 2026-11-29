import QRCode from "qrcode";
import { useEffect, useState } from "react";

/** QR preview with PNG (for slides) and SVG (for print) downloads. */
export function QrCode({ value, filename }: { value: string; filename: string }) {
	const [svg, setSvg] = useState<string | null>(null);

	useEffect(() => {
		QRCode.toString(value, { type: "svg", margin: 2, errorCorrectionLevel: "M", color: { dark: "#1c2833", light: "#ffffff" } })
			.then(setSvg)
			.catch(() => setSvg(null));
	}, [value]);

	function download(href: string, ext: string) {
		const a = document.createElement("a");
		a.href = href;
		a.download = `${filename}.${ext}`;
		a.click();
	}

	async function png() {
		download(
			await QRCode.toDataURL(value, { width: 1200, margin: 2, errorCorrectionLevel: "M", color: { dark: "#1c2833", light: "#ffffff" } }),
			"png",
		);
	}

	function svgFile() {
		if (!svg) return;
		const url = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }));
		download(url, "svg");
		setTimeout(() => URL.revokeObjectURL(url), 1000);
	}

	return (
		<figure className="qr">
			{svg ? <div className="qr__img" dangerouslySetInnerHTML={{ __html: svg }} /> : <div className="qr__img" />}
			<figcaption>
				<button className="btn btn--ghost btn--small" onClick={png}>
					Download PNG
				</button>
				<button className="btn btn--ghost btn--small" onClick={svgFile} disabled={!svg}>
					Download SVG
				</button>
			</figcaption>
		</figure>
	);
}
