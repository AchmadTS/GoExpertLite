import express from "express";
import { request } from "undici";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(cors());

const remoteEndpoints = {
    "buku-sakti": "https://api.ganeshaoperationexpert.com/buku-sakti/mobile/v2/daftar-bundel/lateks",
    "soal-koding": "https://api.ganeshaoperationexpert.com/buku-sakti/mobile/v2/daftar-bundel/soal-koding",
    "soal-referensi": "https://api.ganeshaoperationexpert.com/buku-sakti/mobile/v2/daftar-bundel/soal-referensi",
    "soal-kuis": "https://api.ganeshaoperationexpert.com/buku-sakti/mobile/v2/daftar-bundel/soal-kuis",
    "paket-intensif": "https://api.ganeshaoperationexpert.com/buku-sakti/mobile/v2/daftar-bundel/paket-intensif",
    "soal-racing": "https://api.ganeshaoperationexpert.com/buku-sakti/mobile/v2/daftar-bundel/soal-racing"
};

app.post("/api/:route", async (req, res) => {
    const routeName = req.params.route;
    const targetUrl = remoteEndpoints[routeName];

    if (!targetUrl) {
        return res.status(404).json({ error: "Endpoint not found" });
    }

    const payload = req.body;
    const payloadString = JSON.stringify(payload);

    try {
        const { statusCode, headers, body } = await request(targetUrl, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "x-api-key": "9bbdb53d-ddca-478c-aba6-716f0a36c124",
                // eslint-disable-next-line no-undef
                "Content-Length": Buffer.byteLength(payloadString)
            },
            body: payloadString,
        });

        let data = "";
        for await (const chunk of body) {
            data += chunk;
        }
        res.status(statusCode).set(headers).send(data);

    } catch (error) {
        console.error("Error fetching data with undici:", error);
        res.status(500).json({ error: error.message });
    }
});

// eslint-disable-next-line no-undef
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
    console.log(`Proxy server running on port ${PORT}`);
});
