'use strict';
var _a = require('fs'), createWriteStream = _a.createWriteStream, unlinkSync = _a.unlinkSync;
var cyan = require('chalk').cyan;
var app = require('express')();
app.enable('trust proxy');
var favicon = require('serve-favicon');
var morgan = require('morgan');
var startDate = new Date();
var logStream = createWriteStream("logs/access/archive/" + startDate.getFullYear() + "-" + (startDate.getMonth() +
    1) + "-" + startDate.getDate() + "_" + startDate.getHours() + ":" + startDate.getMinutes() + "." + startDate.getSeconds() + ".log", { flags: 'a' });
unlinkSync('logs/access/latest.log');
var latestLogStream = createWriteStream('logs/access/latest.log', { flags: 'a' });
morgan.token('remote-addr', function (req) {
    return (req.headers['cf-connecting-ip'] ||
        req.headers['x-forwarded-for'] ||
        req.socket.remoteAddress || '0.0.0.0');
});
app.use(favicon('favicon.ico'), [
    morgan('combined', { stream: logStream }),
    morgan('combined', { stream: latestLogStream })
]);
app.use('/', require('./routes/sniper.js'));
app.listen(process.env.PORT, function () {
    console.log(cyan('Server started.'));
});
