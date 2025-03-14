import { request } from "undici";

const remoteEndpoints = {
    "buku-sakti": "https://api.ganeshaoperationexpert.com/buku-sakti/mobile/v2/daftar-bundel/lateks",
    "soal-koding": "https://api.ganeshaoperationexpert.com/buku-sakti/mobile/v2/daftar-bundel/soal-koding",
    "soal-referensi": "https://api.ganeshaoperationexpert.com/buku-sakti/mobile/v2/daftar-bundel/soal-referensi",
    "soal-kuis": "https://api.ganeshaoperationexpert.com/buku-sakti/mobile/v2/daftar-bundel/soal-kuis",
    "paket-intensif": "https://api.ganeshaoperationexpert.com/buku-sakti/mobile/v2/daftar-bundel/paket-intensif",
    "soal-racing": "https://api.ganeshaoperationexpert.com/buku-sakti/mobile/v2/daftar-bundel/soal-racing"
};

export default async function handler(req, res) {
    if (req.method !== "POST") {
        return res.status(405).json({ error: "Method Not Allowed" });
    }

    const { route, ...payload } = req.body;
    const targetUrl = remoteEndpoints[route];

    if (!targetUrl) {
        return res.status(404).json({ error: "Endpoint not found" });
    }

    try {
        const { statusCode, headers, body } = await request(targetUrl, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "x-api-key": "9bbdb53d-ddca-478c-aba6-716f0a36c124"
            },
            body: JSON.stringify(payload)
        });

        let data = "";
        for await (const chunk of body) {
            data += chunk;
        }

        Object.keys(headers).forEach((key) => {
            res.setHeader(key, headers[key]);
        });

        res.status(statusCode).json(JSON.parse(data));
    } catch (error) {
        console.error("Error fetching data:", error);
        res.status(500).json({ error: error.message });
    }
}