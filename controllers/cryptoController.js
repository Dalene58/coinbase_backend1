let cache = {
	data: null,
	timestamp: 0,
};

const ONE_DAY = 24 * 60 * 60 * 1000;

export const getCryptoAll = async (req, res) => {
	try {
		const now = Date.now();

		// 🔥 return cached data if still valid
		if (cache.data && now - cache.timestamp < ONE_DAY) {
			return res.json({
				source: "cache",
				data: cache.data,
			});
		}

		const [globalRes, priceRes, marketRes] = await Promise.all([
			fetch("https://api.coingecko.com/api/v3/global"),
			fetch(
				"https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,litecoin,tether,binancecoin,ripple,usd-coin&vs_currencies=usd&include_24hr_change=true"
			),
			fetch(
				"https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&per_page=10&page=1"
			),
		]);

		const global = await globalRes.json();
		const prices = await priceRes.json();
		const markets = await marketRes.json();

		const data = { global, prices, markets };

		cache = {
			data,
			timestamp: now,
		};

		res.json({
			source: "api",
			data,
		});
	} catch (err) {
		console.error(err);
		res.status(500).json({ error: "Crypto fetch failed" });
	}
};

