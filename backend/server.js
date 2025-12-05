import express from 'express';
const app = express();

app.get('/redirect/success', (req, res) => {
    const deepLink = `hotelbrasileiro://reservas/reservaFinish`;
    res.redirect(deepLink);
});

app.get('/redirect/failure', (req, res) => {
    const deepLink = `hotelbrasileiro://reservas/reservaFinish`;
    res.redirect(deepLink);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
