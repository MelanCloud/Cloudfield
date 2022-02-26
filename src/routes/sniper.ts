'use strict'

const { sleep, diffArr, getRandom, getAH } = require('./auxiliary.js')
const { blackBright, cyan, greenBright, magentaBright, red } = require('chalk')

let auctions = []
const firstRuns = [true, true]
async function getAuctions () {
  while (true) {
    await sleep(async () => {
      console.log(`${blackBright('u/auctions')} : ${cyan('UPDATING')}`)
      auctions = await getAH()
      console.log(`${blackBright('s/auctions')} : ${greenBright(`${auctions.length} SAVED`)}`)
      if (firstRuns[0]) getNewAuctions1()
      else if (firstRuns[1]) getNewAuctions2()
      else getNewAuctions3()
    }, 60000)
  }
}

let newAuctions = []
const snipes = [{ snipes: [], profit: 0 }, { snipes: [], profit: 0 }]
const saves = { previousSave: [], newSave: [] }
async function getNewAuctions1 () {
  console.log(`${blackBright('u/newauctions')} : ${cyan('UPDATING')}`)
  saves.previousSave = auctions
  console.log(`${blackBright('s/newauctions/p')} : ${greenBright(`${saves.previousSave.length} SAVED`)}`)
  if (saves.previousSave.length !== 0) firstRuns[0] = false
}

async function getNewAuctions2 () {
  saves.newSave = auctions
  if (saves.previousSave.length !== saves.newSave.length) {
    firstRuns[1] = false
    console.log(`${blackBright('u/newauctions')} : ${cyan('UPDATING')}`)
    newAuctions = diffArr(saves.previousSave, saves.newSave, 'uuid')
    console.log(`${blackBright('s/newauctions/na')} : ${greenBright(`${newAuctions.length} SAVED`)}`)
    sniper()
  } else {
    console.log(`${blackBright('e/newauctions')} : ${red('NO-CHANGE')}`)
  }
}

async function getNewAuctions3 () {
  saves.previousSave = saves.newSave
  saves.newSave = auctions
  if (saves.previousSave.length !== saves.newSave.length) {
    console.log(`${blackBright('u/newauctions')} : ${cyan('UPDATING')}`)
    newAuctions = diffArr(saves.previousSave, saves.newSave, 'uuid')
    console.log(`${blackBright('s/newauctions/na')} : ${greenBright(`${newAuctions.length} SAVED`)}`)
    sniper()
  } else {
    console.log(`${blackBright('e/newauctions')} : ${red('NO-CHANGE')}`)
  }
}

getAuctions()

const router = require('express').Router()

router.get('/', (req, res) => {
  res.status(200).json({
    status: 200,
    free_endpoints: ['/fsnipes'],
    paid_endpoints: ['/snipes']
  })
})

const KEYS = process.env.KEYS.split(/\s*,\s*/g)

router.get('/snipes', (req, res) => {
  if (KEYS.includes(req.query.key)) {
    const sentSnipes = { snipes: [], profit: 0 }
    sentSnipes.snipes = snipes[0].snipes
    sentSnipes.profit = snipes[0].profit
    if (req.query.limit && req.query.limit !== 0 && req.query.limit <= snipes[0].snipes.length && snipes[0].snipes.length !== 0) {
      sentSnipes.snipes = snipes[0].snipes.slice(0, req.query.limit)
      const profitReducer = (acc, curr) => ({ estimated_profit: acc.estimated_profit + curr.estimated_profit })
      sentSnipes.profit = sentSnipes.snipes.reduce(profitReducer).estimated_profit
    }
    if (req.query.sort && Object.getOwnPropertyNames(snipes[0].snipes[0]).includes(req.query.sort)) {
      sentSnipes.snipes = sentSnipes.snipes.sort((a, b) => (a[req.query.sort] - b[req.query.sort]))
    }
    res.status(200).json({
      status: 200,
      total_profit: sentSnipes.profit,
      total_snipes: sentSnipes.snipes.length,
      snipes: sentSnipes.snipes
    })
  } else {
    res.status(401).json({
      status: 401,
      cause: 'Missing or invalid key!'
    })
  }
})

router.get('/fsnipes', (req, res) => {
  const sentSnipes = { snipes: [], profit: 0 }
  sentSnipes.snipes = snipes[1].snipes
  sentSnipes.profit = snipes[1].profit
  if (req.query.limit && req.query.limit !== 0 && req.query.limit <= snipes[1].snipes.length && snipes[1].snipes.length !== 0) {
    sentSnipes.snipes = snipes[1].snipes.slice(0, req.query.limit)
    const profitReducer = (acc, curr) => ({ estimated_profit: acc.estimated_profit + curr.estimated_profit })
    sentSnipes.profit = sentSnipes.snipes.reduce(profitReducer).estimated_profit
  }
  if (req.query.sort && Object.getOwnPropertyNames(snipes[1].snipes[0]).includes(req.query.sort)) {
    sentSnipes.snipes = sentSnipes.snipes.sort((a, b) => (a[req.query.sort] - b[req.query.sort]))
  }
  res.status(200).json({
    status: 200,
    total_profit: sentSnipes.profit,
    total_snipes: sentSnipes.snipes.length,
    snipes: sentSnipes.snipes
  })
})

module.exports = router

function sniper () {
  if (newAuctions.length <= 5000) {
    console.log(`${blackBright('u/snipes')} : ${cyan('UPDATING')}`)
    let snipesSave = []
    let firstItem = true

    // Snipe Validation Algorithm
    for (const item of newAuctions) {
      const itemArray = auctions.filter(auctionItem => auctionItem.item_id === item.item_id)
      if (itemArray.length < 10) continue
      const costArray = itemArray.map(auctionItem => auctionItem.item_price).sort((a, b) => a - b)
      let estimatedProfit = costArray[1] - item.item_price
      if (costArray[1] >= 1000000) estimatedProfit = estimatedProfit * 0.98
      if (estimatedProfit < 10000) continue
      if (firstItem) {
        firstItem = false
        snipesSave = snipes[0].snipes
        snipes[0].snipes = []
      }
      snipes[0].snipes.push(item)
      item.lbin = costArray[1]
      item.estimated_profit = estimatedProfit
    }

    if (snipes[0].snipes.length === 0) {
      snipes[0].snipes = snipesSave
      snipesSave = []
    } else {
      snipes[0].snipes.sort((a, b) => b.estimated_profit - a.estimated_profit)

      const profitReducer = (acc, curr) => ({ estimated_profit: acc.estimated_profit + curr.estimated_profit })
      snipes[0].profit = Math.round(snipes[0].snipes.reduce(profitReducer).estimated_profit)
      snipes[1].snipes = getRandom(snipes[0].snipes, 3)
      snipes[1].profit = snipes[1].snipes.reduce(profitReducer).estimated_profit
    }
    console.log(`${blackBright('s/snipes')} : ${greenBright(`${snipes[0].snipes.length} SAVED`)}`)
    console.log(`${blackBright('p/snipes')} : ${magentaBright(`PROFIT: ${snipes[0].profit.toLocaleString()}`)}`)
  } else {
    console.log(`${blackBright('e/snipes')} : ${red('OVERLOAD')}`)
  }
}
