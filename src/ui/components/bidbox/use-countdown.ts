"use client";

import * as React from "react";

export function useCountdown(endsAt: string) {
	const [now, setNow] = React.useState(() => Date.now());

	React.useEffect(() => {
		const id = window.setInterval(() => setNow(Date.now()), 1000);
		return () => window.clearInterval(id);
	}, []);

	const end = Date.parse(endsAt);
	const ms = end - now;
	const ended = Number.isNaN(end) || ms <= 0;

	if (ended) {
		return { ended: true as const, label: "Closed", urgent: false };
	}

	const totalSec = Math.floor(ms / 1000);
	const h = Math.floor(totalSec / 3600);
	const m = Math.floor((totalSec % 3600) / 60);
	const s = totalSec % 60;
	const label =
		h > 24
			? `${Math.floor(h / 24)}d ${h % 24}h`
			: h > 0
				? `${h}h ${m.toString().padStart(2, "0")}m`
				: `${m}:${s.toString().padStart(2, "0")}`;

	return { ended: false as const, label, urgent: ms < 4 * 3600_000 };
}
