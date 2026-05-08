const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Mini CRM Backend Running');
});

app.post('/', (req, res) => {

    console.log(req.body);

    res.json({
        message: "Lead received successfully",
        data: req.body
    });

});

app.listen(5000, () => {
    console.log('Server running on port 5000');
});