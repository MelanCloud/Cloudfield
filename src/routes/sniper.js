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
var _a = require('./auxiliary.js'), sleep = _a.sleep, diffArr = _a.diffArr, getRandom = _a.getRandom, getAH = _a.getAH;
var _b = require('chalk'), blackBright = _b.blackBright, cyan = _b.cyan, greenBright = _b.greenBright, magentaBright = _b.magentaBright, red = _b.red;
var auctions = [];
var firstRuns = [true, true];
function getAuctions() {
    return __awaiter(this, void 0, void 0, function () {
        var _this = this;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    if (!true) return [3 /*break*/, 2];
                    return [4 /*yield*/, sleep(function () { return __awaiter(_this, void 0, void 0, function () {
                            return __generator(this, function (_a) {
                                switch (_a.label) {
                                    case 0:
                                        console.log(blackBright('u/auctions') + " : " + cyan('UPDATING'));
                                        return [4 /*yield*/, getAH()];
                                    case 1:
                                        auctions = _a.sent();
                                        console.log(blackBright('s/auctions') + " : " + greenBright(auctions.length + " SAVED"));
                                        if (firstRuns[0])
                                            getNewAuctions1();
                                        else if (firstRuns[1])
                                            getNewAuctions2();
                                        else
                                            getNewAuctions3();
                                        return [2 /*return*/];
                                }
                            });
                        }); }, 60000)];
                case 1:
                    _a.sent();
                    return [3 /*break*/, 0];
                case 2: return [2 /*return*/];
            }
        });
    });
}
var newAuctions = [];
var snipes = [{ snipes: [], profit: 0 }, { snipes: [], profit: 0 }];
var saves = { previousSave: [], newSave: [] };
function getNewAuctions1() {
    return __awaiter(this, void 0, void 0, function () {
        return __generator(this, function (_a) {
            console.log(blackBright('u/newauctions') + " : " + cyan('UPDATING'));
            saves.previousSave = auctions;
            console.log(blackBright('s/newauctions/p') + " : " + greenBright(saves.previousSave.length + " SAVED"));
            if (saves.previousSave.length !== 0)
                firstRuns[0] = false;
            return [2 /*return*/];
        });
    });
}
function getNewAuctions2() {
    return __awaiter(this, void 0, void 0, function () {
        return __generator(this, function (_a) {
            saves.newSave = auctions;
            if (saves.previousSave.length !== saves.newSave.length) {
                firstRuns[1] = false;
                console.log(blackBright('u/newauctions') + " : " + cyan('UPDATING'));
                newAuctions = diffArr(saves.previousSave, saves.newSave, 'uuid');
                console.log(blackBright('s/newauctions/na') + " : " + greenBright(newAuctions.length + " SAVED"));
                sniper();
            }
            else {
                console.log(blackBright('e/newauctions') + " : " + red('NO-CHANGE'));
            }
            return [2 /*return*/];
        });
    });
}
function getNewAuctions3() {
    return __awaiter(this, void 0, void 0, function () {
        return __generator(this, function (_a) {
            saves.previousSave = saves.newSave;
            saves.newSave = auctions;
            if (saves.previousSave.length !== saves.newSave.length) {
                console.log(blackBright('u/newauctions') + " : " + cyan('UPDATING'));
                newAuctions = diffArr(saves.previousSave, saves.newSave, 'uuid');
                console.log(blackBright('s/newauctions/na') + " : " + greenBright(newAuctions.length + " SAVED"));
                sniper();
            }
            else {
                console.log(blackBright('e/newauctions') + " : " + red('NO-CHANGE'));
            }
            return [2 /*return*/];
        });
    });
}
getAuctions();
var router = require('express').Router();
router.get('/', function (req, res) {
    res.status(200).json({
        status: 200,
        free_endpoints: ['/fsnipes'],
        paid_endpoints: ['/snipes']
    });
});
var KEYS = process.env.KEYS.split(/\s*,\s*/g);
router.get('/snipes', function (req, res) {
    if (KEYS.includes(req.query.key)) {
        var sentSnipes = { snipes: [], profit: 0 };
        sentSnipes.snipes = snipes[0].snipes;
        sentSnipes.profit = snipes[0].profit;
        if (req.query.limit && req.query.limit !== 0 && req.query.limit <= snipes[0].snipes.length && snipes[0].snipes.length !== 0) {
            sentSnipes.snipes = snipes[0].snipes.slice(0, req.query.limit);
            var profitReducer = function (acc, curr) { return ({ estimated_profit: acc.estimated_profit + curr.estimated_profit }); };
            sentSnipes.profit = sentSnipes.snipes.reduce(profitReducer).estimated_profit;
        }
        if (req.query.sort && Object.getOwnPropertyNames(snipes[0].snipes[0]).includes(req.query.sort)) {
            sentSnipes.snipes = sentSnipes.snipes.sort(function (a, b) { return (a[req.query.sort] - b[req.query.sort]); });
        }
        res.status(200).json({
            status: 200,
            total_profit: sentSnipes.profit,
            total_snipes: sentSnipes.snipes.length,
            snipes: sentSnipes.snipes
        });
    }
    else {
        res.status(401).json({
            status: 401,
            cause: 'Missing or invalid key!'
        });
    }
});
router.get('/fsnipes', function (req, res) {
    var sentSnipes = { snipes: [], profit: 0 };
    sentSnipes.snipes = snipes[1].snipes;
    sentSnipes.profit = snipes[1].profit;
    if (req.query.limit && req.query.limit !== 0 && req.query.limit <= snipes[1].snipes.length && snipes[1].snipes.length !== 0) {
        sentSnipes.snipes = snipes[1].snipes.slice(0, req.query.limit);
        var profitReducer = function (acc, curr) { return ({ estimated_profit: acc.estimated_profit + curr.estimated_profit }); };
        sentSnipes.profit = sentSnipes.snipes.reduce(profitReducer).estimated_profit;
    }
    if (req.query.sort && Object.getOwnPropertyNames(snipes[1].snipes[0]).includes(req.query.sort)) {
        sentSnipes.snipes = sentSnipes.snipes.sort(function (a, b) { return (a[req.query.sort] - b[req.query.sort]); });
    }
    res.status(200).json({
        status: 200,
        total_profit: sentSnipes.profit,
        total_snipes: sentSnipes.snipes.length,
        snipes: sentSnipes.snipes
    });
});
module.exports = router;
function sniper() {
    if (newAuctions.length <= 5000) {
        console.log(blackBright('u/snipes') + " : " + cyan('UPDATING'));
        var snipesSave = [];
        var firstItem = true;
        var _loop_1 = function (item) {
            var itemArray = auctions.filter(function (auctionItem) { return auctionItem.item_id === item.item_id; });
            if (itemArray.length < 10)
                return "continue";
            var costArray = itemArray.map(function (auctionItem) { return auctionItem.item_price; }).sort(function (a, b) { return a - b; });
            var estimatedProfit = costArray[1] - item.item_price;
            if (costArray[1] >= 1000000)
                estimatedProfit = estimatedProfit * 0.98;
            if (estimatedProfit < 10000)
                return "continue";
            if (firstItem) {
                firstItem = false;
                snipesSave = snipes[0].snipes;
                snipes[0].snipes = [];
            }
            snipes[0].snipes.push(item);
            item.lbin = costArray[1];
            item.estimated_profit = estimatedProfit;
        };
        // Snipe Validation Algorithm
        for (var _i = 0, newAuctions_1 = newAuctions; _i < newAuctions_1.length; _i++) {
            var item = newAuctions_1[_i];
            _loop_1(item);
        }
        if (snipes[0].snipes.length === 0) {
            snipes[0].snipes = snipesSave;
            snipesSave = [];
        }
        else {
            snipes[0].snipes.sort(function (a, b) { return b.estimated_profit - a.estimated_profit; });
            var profitReducer = function (acc, curr) { return ({ estimated_profit: acc.estimated_profit + curr.estimated_profit }); };
            snipes[0].profit = Math.round(snipes[0].snipes.reduce(profitReducer).estimated_profit);
            snipes[1].snipes = getRandom(snipes[0].snipes, 3);
            snipes[1].profit = snipes[1].snipes.reduce(profitReducer).estimated_profit;
        }
        console.log(blackBright('s/snipes') + " : " + greenBright(snipes[0].snipes.length + " SAVED"));
        console.log(blackBright('p/snipes') + " : " + magentaBright("PROFIT: " + snipes[0].profit.toLocaleString()));
    }
    else {
        console.log(blackBright('e/snipes') + " : " + red('OVERLOAD'));
    }
}
