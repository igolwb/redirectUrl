const express = require('express');
const app = express();

app.get('/redirect/success', (req, res) => {
    const deepLink = `myapp://reserva/success`;
    res.redirect(deepLink);
});

app.get('/redirect/failure', (req, res) => {
    const deepLink = `myapp://reserva/failure`;
    res.redirect(deepLink);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});