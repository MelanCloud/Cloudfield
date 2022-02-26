'use strict'

const { performance } = require('perf_hooks')
const fetch = require('node-fetch')
const nbt = require('nbt')
const { gunzipSync } = require('zlib')

/**
 * Delays program execution.
 * @example Delays program execution for 5000 ms after printing `Immediate` to the console, then `After 5s` when its 5000 ms has past. Subtracts given function run-time from given ms. If no function needed to run, use `() => {}`.
 * 
 * await sleep(() => {
 *   console.log('Immediate')
 * }, 5000)
 * console.log('After 5s')
 */
async function sleep (fn: Function, ms: number) {
  const start = performance.now()
  fn()
  let time = performance.now() - start
  if (time > ms) time = 0
  return new Promise(resolve => setTimeout(resolve, ms - time))
}
/**
 * Finds difference between 2 arrays of objects based on their property.  Non-symmetrical.
 * @example Result: [{uuid: 2}]
 * 
 * var arr1 = [{uuid: 3}, {uuid: 1}]
 * var arr2 = [{uuid: 1}, {uuid: 2}]
 * var diff = diffArr(arr1, arr2, 'uuid')
 */
function diffArr<T> (arr1: T[], arr2: T[], property: keyof T) {
  const arr1Mapped = arr1.map(item => item[property])
  const notInArr1 = arr2.filter(e => !arr1Mapped.includes(e[property]))
  return notInArr1
}
/**
 * Finds n random elements from the given array
 * @example Result: [3, 1, 4]
 * 
 * var arr1 = [1, 2, 3, 4, 5]
 * getRandom(arr1, 3)
 */
function getRandom (arr: any[], n: number) {
  arr = [...arr]
  const items = []
  for (let j = 0; j < n; j++) {
    const i = Math.floor(Math.random() * arr.length)
    const item = arr[i]
    arr.splice(i, 1)
    items.push(item)
  }
  return items
}

/**
 * Gets auction data from given page.
 * @example Result: [ (Auctions) ]
 * 
 * getAuctionPage()
 */
async function getAuctionPage (page = 0): Promise<{}> {
  const res = await fetch(`https://api.hypixel.net/skyblock/auctions?page=${page}`)
  if (!res.ok) throw new Error(`An error has occured: ${res.status}`)

  const text = await res.text()
  try {
    const data = JSON.parse(text)
    const filteredAuctions = data.auctions.filter((auction) =>
      auction.bin &&
      auction.item_name !== 'Enchanted Book' &&
      auction.item_name !== 'null' &&
      !/\[Lvl .*/.test(auction.item_name) &&
      !/.+?(?=Potion Potion)/.test(auction.extra)
    )
    const parsedAuctions = JSON.parse(JSON.stringify(filteredAuctions))
    for (const auction of parsedAuctions) {
      const buffer = gunzipSync(Buffer.from(auction.item_bytes, 'base64'))
      type nbtDataType = { value: { i: { value: { value: [{ tag: { value: { ExtraAttributes: { value: { id: { value: string } } } } } }] } } } }
      nbt.parse(buffer, (err: Error, data: nbtDataType) => {
        if (err) return console.log(err)
        auction.item_id = data.value.i.value.value[0].tag.value.ExtraAttributes.value.id.value
      })
    }
    const ids = ['CARPENTRY_BENCH', 'HOLOGRAM', 'HARP', 'STOOL', 'COFFEE_TABLE', 'DINING_CHAIR', 'DINING_TABLE', 'MINION_CHAIR', 'SKYBLOCK_CHAIR', 'FANCY_FLOWER_POT', 'SKYBLOCK_BENCH', 'SKYBLOCK_TABLE', 'ARMOR_SHOWCASE', 'SCARECROW', 'DESK', 'BOOKCASE', 'SMALL_SHELVES', 'WEAPON_RACK', 'CAMPFIRE', 'TIKI_TORCH', 'FIREPLACE', 'FURNACE_PLUS', 'CHEST_SHELVES', 'BEST_WEAPON_RACK', 'HAY_BED', 'LARGE_BED', 'WATER_TROUGH', 'FOOD_TROUGH', 'MEDIUM_SHELVES', 'CRAFTING_PLUS', 'WOOD_CHEST', 'DIAMOND_CHEST', 'EMERALD_CHEST', 'IRON_CHEST', 'GOLD_CHEST', 'LAPIS_CHEST', 'REDSTONE_CHEST', 'ENDER_PLUS', 'ENDSTONE_CHEST', 'BREWING_PLUS', 'ENCHANTING_PLUS', 'BLACKSMITH_PLUS', 'SKULL_CHEST', 'HYPIXEL_CASTLE', 'BEACH_CHAIR', 'BEACH_CHAIR_PLUS', 'BEACH_BALL', 'PICNIC SET', 'RED_TENT', 'COLD_ONES', 'ILLUSION GLASS', 'FLYING_BATS', 'HALLOWEEN_CANDLES', 'CANDY_BOWL', 'STACKED_PUMPKINS', 'GHOST_BOOK', 'PEDESTAL', 'ZOMBIE_GRAVE', 'CAULDRON', 'PRESENTS', 'STOCKING', 'NUTCRACKER', 'SMALL_XTREE', 'GARLAND', 'BIG_XTREE', 'CANDLE_ARCH', 'SNOWMAN', 'EGG_PILE', 'EASTER_BASKET', 'BUNNY', 'CHICK_NEST', 'BUNNY_JERRY', 'LIFE_PRESERVER', 'BBQ', 'DINGY', 'COFFIN', 'MUMMY CANDLE', 'CRYSTAL_BALL', 'STAR_DECORATIONS', 'REINDEER_PLUSH', 'SLED', 'WREATH', 'GINGERBREAD_HOUSE', 'EGG_STACK', 'FLOWER_BED', 'CARROT_PATCH', 'HAY_BALE', 'RABBIT_HUTCH', 'CHICKEN_COOP', 'DECK_CHAIR', 'BEACH_UMBRELLA', 'SURFBOARD', 'MINI_SANDCASTLE', 'BLACK_CAT_PLUSH', 'WITCH_BROOMSTICK', 'CANDLE_TABLE', 'SKULL_VASE', 'HAPPY_SNOWMAN', 'ICE_SOFA', 'ICE_FIREPLACE', 'ICE_CHAIR', 'ICE_DINNER_TABLE', 'ICE_KNIGHT_STATUE']
    type auctionType = { uuid: string; item_name: string; item_id: string; starting_bid: number }
    const idFilteredAuctions = parsedAuctions.filter((auction: auctionType) => !auction.item_id.includes(ids))
    const auctions = idFilteredAuctions.map((auction: auctionType) => {
      return {
        uuid: auction.uuid,
        item_name: auction.item_name,
        item_id: auction.item_id,
        item_price: auction.starting_bid
      }
    })

    return auctions
  } catch (err) {
    throw new Error(`Did not receive JSON, instead received: ${text} on page ${page}`)
  }
}

/**
 * Gets total pages of Auction House.
 * @example Result: 73
 * 
 * getTotalPages()
 */
async function getTotalPages (): Promise<number> {
  const res = await fetch('https://api.hypixel.net/skyblock/auctions')
  if (!res.ok) throw new Error(`An error has occured: ${res.status}`)
  return (await res.json()).totalPages
}
/**
 * Gets all BIN listings in the Auction House.
 * @example Result: [ (Auctions) ]
 * 
 * getAH()
 */
async function getAH (): Promise<any []> {
  const totalPages = await getTotalPages()
  
  const completedPages = []
  const failedPages = []
  const ah = []
  for (let pageNum = 0; pageNum < totalPages; pageNum++) {
    try {
      const page = await getAuctionPage(pageNum)
      ah.push(...page)

      completedPages.push(pageNum)
    } catch (err) {
      console.log(pageNum, err)
      failedPages.push(pageNum)
    } finally {
      if ((completedPages.length + failedPages.length) === totalPages) return ah
    }
  }
}

module.exports = {
  sleep,
  diffArr,
  getRandom,
  getAH
}
