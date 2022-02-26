'use strict';
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : new P(function (resolve) { resolve(result.value); }).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (_) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var performance = require('perf_hooks').performance;
var fetch = require('node-fetch');
var nbt = require('nbt');
var gunzipSync = require('zlib').gunzipSync;
/**
 * Delays program execution.
 * @example Delays program execution for 5000 ms after printing `Immediate` to the console, then `After 5s` when its 5000 ms has past. Subtracts given function run-time from given ms. If no function needed to run, use `() => {}`.
 *
 * await sleep(() => {
 *   console.log('Immediate')
 * }, 5000)
 * console.log('After 5s')
 */
function sleep(fn, ms) {
    return __awaiter(this, void 0, void 0, function () {
        var start, time;
        return __generator(this, function (_a) {
            start = performance.now();
            fn();
            time = performance.now() - start;
            if (time > ms)
                time = 0;
            return [2 /*return*/, new Promise(function (resolve) { return setTimeout(resolve, ms - time); })];
        });
    });
}
/**
 * Finds difference between 2 arrays of objects based on their property.  Non-symmetrical.
 * @example Result: [{uuid: 2}]
 *
 * var arr1 = [{uuid: 3}, {uuid: 1}]
 * var arr2 = [{uuid: 1}, {uuid: 2}]
 * var diff = diffArr(arr1, arr2, 'uuid')
 */
function diffArr(arr1, arr2, property) {
    var arr1Mapped = arr1.map(function (item) { return item[property]; });
    var notInArr1 = arr2.filter(function (e) { return !arr1Mapped.includes(e[property]); });
    return notInArr1;
}
/**
 * Finds n random elements from the given array
 * @example Result: [3, 1, 4]
 *
 * var arr1 = [1, 2, 3, 4, 5]
 * getRandom(arr1, 3)
 */
function getRandom(arr, n) {
    arr = arr.slice();
    var items = [];
    for (var j = 0; j < n; j++) {
        var i = Math.floor(Math.random() * arr.length);
        var item = arr[i];
        arr.splice(i, 1);
        items.push(item);
    }
    return items;
}
/**
 * Gets auction data from given page.
 * @example Result: [ (Auctions) ]
 *
 * getAuctionPage()
 */
function getAuctionPage(page) {
    if (page === void 0) { page = 0; }
    return __awaiter(this, void 0, void 0, function () {
        var res, text, data, filteredAuctions, parsedAuctions, _loop_1, _i, parsedAuctions_1, auction, ids_1, idFilteredAuctions, auctions;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, fetch("https://api.hypixel.net/skyblock/auctions?page=" + page)];
                case 1:
                    res = _a.sent();
                    if (!res.ok)
                        throw new Error("An error has occured: " + res.status);
                    return [4 /*yield*/, res.text()];
                case 2:
                    text = _a.sent();
                    try {
                        data = JSON.parse(text);
                        filteredAuctions = data.auctions.filter(function (auction) {
                            return auction.bin &&
                                auction.item_name !== 'Enchanted Book' &&
                                auction.item_name !== 'null' &&
                                !/\[Lvl .*/.test(auction.item_name) &&
                                !/.+?(?=Potion Potion)/.test(auction.extra);
                        });
                        parsedAuctions = JSON.parse(JSON.stringify(filteredAuctions));
                        _loop_1 = function (auction) {
                            var buffer = gunzipSync(Buffer.from(auction.item_bytes, 'base64'));
                            nbt.parse(buffer, function (err, data) {
                                if (err)
                                    return console.log(err);
                                auction.item_id = data.value.i.value.value[0].tag.value.ExtraAttributes.value.id.value;
                            });
                        };
                        for (_i = 0, parsedAuctions_1 = parsedAuctions; _i < parsedAuctions_1.length; _i++) {
                            auction = parsedAuctions_1[_i];
                            _loop_1(auction);
                        }
                        ids_1 = ['CARPENTRY_BENCH', 'HOLOGRAM', 'HARP', 'STOOL', 'COFFEE_TABLE', 'DINING_CHAIR', 'DINING_TABLE', 'MINION_CHAIR', 'SKYBLOCK_CHAIR', 'FANCY_FLOWER_POT', 'SKYBLOCK_BENCH', 'SKYBLOCK_TABLE', 'ARMOR_SHOWCASE', 'SCARECROW', 'DESK', 'BOOKCASE', 'SMALL_SHELVES', 'WEAPON_RACK', 'CAMPFIRE', 'TIKI_TORCH', 'FIREPLACE', 'FURNACE_PLUS', 'CHEST_SHELVES', 'BEST_WEAPON_RACK', 'HAY_BED', 'LARGE_BED', 'WATER_TROUGH', 'FOOD_TROUGH', 'MEDIUM_SHELVES', 'CRAFTING_PLUS', 'WOOD_CHEST', 'DIAMOND_CHEST', 'EMERALD_CHEST', 'IRON_CHEST', 'GOLD_CHEST', 'LAPIS_CHEST', 'REDSTONE_CHEST', 'ENDER_PLUS', 'ENDSTONE_CHEST', 'BREWING_PLUS', 'ENCHANTING_PLUS', 'BLACKSMITH_PLUS', 'SKULL_CHEST', 'HYPIXEL_CASTLE', 'BEACH_CHAIR', 'BEACH_CHAIR_PLUS', 'BEACH_BALL', 'PICNIC SET', 'RED_TENT', 'COLD_ONES', 'ILLUSION GLASS', 'FLYING_BATS', 'HALLOWEEN_CANDLES', 'CANDY_BOWL', 'STACKED_PUMPKINS', 'GHOST_BOOK', 'PEDESTAL', 'ZOMBIE_GRAVE', 'CAULDRON', 'PRESENTS', 'STOCKING', 'NUTCRACKER', 'SMALL_XTREE', 'GARLAND', 'BIG_XTREE', 'CANDLE_ARCH', 'SNOWMAN', 'EGG_PILE', 'EASTER_BASKET', 'BUNNY', 'CHICK_NEST', 'BUNNY_JERRY', 'LIFE_PRESERVER', 'BBQ', 'DINGY', 'COFFIN', 'MUMMY CANDLE', 'CRYSTAL_BALL', 'STAR_DECORATIONS', 'REINDEER_PLUSH', 'SLED', 'WREATH', 'GINGERBREAD_HOUSE', 'EGG_STACK', 'FLOWER_BED', 'CARROT_PATCH', 'HAY_BALE', 'RABBIT_HUTCH', 'CHICKEN_COOP', 'DECK_CHAIR', 'BEACH_UMBRELLA', 'SURFBOARD', 'MINI_SANDCASTLE', 'BLACK_CAT_PLUSH', 'WITCH_BROOMSTICK', 'CANDLE_TABLE', 'SKULL_VASE', 'HAPPY_SNOWMAN', 'ICE_SOFA', 'ICE_FIREPLACE', 'ICE_CHAIR', 'ICE_DINNER_TABLE', 'ICE_KNIGHT_STATUE'];
                        idFilteredAuctions = parsedAuctions.filter(function (auction) { return !auction.item_id.includes(ids_1); });
                        auctions = idFilteredAuctions.map(function (auction) {
                            return {
                                uuid: auction.uuid,
                                item_name: auction.item_name,
                                item_id: auction.item_id,
                                item_price: auction.starting_bid
                            };
                        });
                        return [2 /*return*/, auctions];
                    }
                    catch (err) {
                        throw new Error("Did not receive JSON, instead received: " + text + " on page " + page);
                    }
                    return [2 /*return*/];
            }
        });
    });
}
/**
 * Gets total pages of Auction House.
 * @example Result: 73
 *
 * getTotalPages()
 */
function getTotalPages() {
    return __awaiter(this, void 0, void 0, function () {
        var res;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, fetch('https://api.hypixel.net/skyblock/auctions')];
                case 1:
                    res = _a.sent();
                    if (!res.ok)
                        throw new Error("An error has occured: " + res.status);
                    return [4 /*yield*/, res.json()];
                case 2: return [2 /*return*/, (_a.sent()).totalPages];
            }
        });
    });
}
/**
 * Gets all BIN listings in the Auction House.
 * @example Result: [ (Auctions) ]
 *
 * getAH()
 */
function getAH() {
    return __awaiter(this, void 0, void 0, function () {
        var totalPages, completedPages, failedPages, ah, pageNum, page, err_1;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, getTotalPages()];
                case 1:
                    totalPages = _a.sent();
                    completedPages = [];
                    failedPages = [];
                    ah = [];
                    pageNum = 0;
                    _a.label = 2;
                case 2:
                    if (!(pageNum < totalPages)) return [3 /*break*/, 8];
                    _a.label = 3;
                case 3:
                    _a.trys.push([3, 5, 6, 7]);
                    return [4 /*yield*/, getAuctionPage(pageNum)];
                case 4:
                    page = _a.sent();
                    ah.push.apply(ah, page);
                    completedPages.push(pageNum);
                    return [3 /*break*/, 7];
                case 5:
                    err_1 = _a.sent();
                    console.log(pageNum, err_1);
                    failedPages.push(pageNum);
                    return [3 /*break*/, 7];
                case 6:
                    if ((completedPages.length + failedPages.length) === totalPages)
                        return [2 /*return*/, ah];
                    return [7 /*endfinally*/];
                case 7:
                    pageNum++;
                    return [3 /*break*/, 2];
                case 8: return [2 /*return*/];
            }
        });
    });
}
module.exports = {
    sleep: sleep,
    diffArr: diffArr,
    getRandom: getRandom,
    getAH: getAH
};
