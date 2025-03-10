/* eslint-disable no-undef */
import express from "express";
import { request } from "undici";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(cors());

app.post("/api/buku-sakti", async (req, res) => {
    const payload = req.body;
    const payloadString = JSON.stringify(payload);
    const url =
        "https://api.ganeshaoperationexpert.com/buku-sakti/mobile/v2/daftar-bundel/lateks";

    try {
        const { statusCode, headers, body } = await request(url, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "x-api-key": "9bbdb53d-ddca-478c-aba6-716f0a36c124",
                // "authorization":
                //     "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJub3JlZyI6IjI0OTk4NTgzNjk2MCIsImRldmljZV9pZCI6ImYyY2NmMzhiMmYzMjcxZjAiLCJpYXQiOjE3MzkxNjc4ODgsImV4cCI6MTczOTI1NDI4OH0.5RkRH-ggT9nxA9chD-4GwesEmf8jCh776rZB8zEEoks",
                "Content-Length": Buffer.byteLength(payloadString),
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

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
    console.log(`Proxy server running on port ${PORT}`);
});
