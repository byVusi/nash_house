import { sortObjectsByDate } from "./utils.js";

export class Media {
	constructor(
		date,
		imageSRC = "./assets/media/images/placeholder.jpg",
		imageALT = "",
	) {
		this.date = date;
		this.imageSRC = imageSRC;
		this.imageALT = imageALT;
	}
}

export const media = [];

// 2025 uploads
for (let i = 0; i < 18; i++) {
	media.push(
		new Media(
			"2025-12-04",
			`assets/media/images/gallery/2025/2025-nash-${i}.jpg`,
		),
	);
}

// 2026 uploads
for (let i = 0; i < 6; i++) {
	media.push(
		new Media(
			"2026-10-12",
			`assets/media/images/gallery/2026/2026-nash-${i}.jpg`,
		),
	);
}

media.push(
	new Media("2026-10-26", "assets/media/images/gallery/2026/2026-nash-6.jpg"),
);
media.push(
	new Media("2026-12-03", "assets/media/images/gallery/2026/2026-nash-7.jpg"),
);
media.push(
	new Media("2026-12-07", "assets/media/images/gallery/2026/2026-nash-8.jpg"),
);

export const sortedMedia = sortObjectsByDate(media, "date", false);
