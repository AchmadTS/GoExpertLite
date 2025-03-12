import express from "express";
import { request } from "undici";
import cors from "cors";
import fs from "fs";
import https from "https";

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
        return res.status(404).json({ error: "Endpoint tidak ditemukan" });
    }

    try {
        const { statusCode, body } = await request(targetUrl, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "x-api-key": "9bbdb53d-ddca-478c-aba6-716f0a36c124",
            },
        });

        let data = "";
        for await (const chunk of body) {
            data += chunk;
        }

        res.status(statusCode).json(JSON.parse(data));
    } catch (error) {
        console.error("Error fetching data:", error);
        res.status(500).json({ error: "Gagal mengambil data dari server" });
    }
});

const options = {
    key: fs.readFileSync("/path/to/your/private-key.pem"),
    cert: fs.readFileSync("/path/to/your/certificate.pem")
};

https.createServer(options, app).listen(3001, () => {
    console.log("Proxy server berjalan di port 3001 dengan HTTPS");
});
