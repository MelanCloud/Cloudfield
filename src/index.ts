'use strict'

const { createWriteStream, unlinkSync } = require('fs')
const { cyan } = require('chalk')
const app = require('express')()

app.enable('trust proxy')

const favicon = require('serve-favicon')
const morgan = require('morgan')

const startDate = new Date()
const logStream = createWriteStream(`logs/access/archive/${startDate.getFullYear()}-${startDate.getMonth() +
1}-${startDate.getDate()}_${startDate.getHours()}:${startDate.getMinutes()}.${startDate.getSeconds()}.log`, { flags: 'a' })
unlinkSync('logs/access/latest.log')
const latestLogStream = createWriteStream('logs/access/latest.log', { flags: 'a' })
morgan.token('remote-addr', (req) => {
  return (
    req.headers['cf-connecting-ip'] ||
    req.headers['x-forwarded-for'] ||
    req.socket.remoteAddress || '0.0.0.0'
  )
})

app.use(
  favicon('favicon.ico'),
  [
    morgan('combined', { stream: logStream }),
    morgan('combined', { stream: latestLogStream })
  ]
)

app.use('/', require('./routes/sniper.js'))

app.listen(process.env.PORT, () => {
  console.log(cyan('Server started.'))
})
