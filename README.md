# Cloudfield (DEPRECATED)

## Introduction

This is a project that aims to be the best flipping and endpoint utility for Hypixel Skyblock!

## Information

Base link: `https://Cloudfield.neonrainbow.repl.co`

* `/snipes`
  * Displays detected snipes. (30+ Snipes / Minute)

* `?key`
  * string - API KEY : The API key received by me. If you don't have one, contact me!

### Parameters

Query parameters that you can use to access the API and mutate the data given to you!

Note: After the first parameter, replace the **?** with a **&**

Recommended to use Chrome extensions like:
* [JSON Formatter](https://chrome.google.com/webstore/detail/json-formatter/bcjindcccaagfpapjjmafapmmgkkhgoa?hl=en)
* [JSON Viewer](https://chrome.google.com/webstore/detail/json-viewer/gbmdgpbipfallnflgajpaliibnhdgobh?hl=en-US)

#### Optional

* `?sort`
  * string - OBJECT PROPERTY : The object property that you input will determine how the data will be sorted. At the moment, its always in descending order.
* `?limit`
  * number - NUMERICAL VALUE : The number you input will limit the amount of auctions you will view.

## Setup : TODO

1. Setup

* [x] New Auction Detection
* [x] Sniper
* [x] Host
* [x] Endpoints

## Back-End : TODO

1. Sniper

* [ ] Support for Enchantment Books, Potions, and Pets
* [ ] Sync to API updates
* [ ] Queue system to prevent overflow
* [ ] Keep snipes found in older operations if they havent been taken or expired

2. Endpoints

* [x] ?limit, ?sort
* [ ] ?filter, ?query
* [ ] Seperate endpoint (possibly) that checks the auction house completely for snipes, rather than just new auctions, will be the same endpoint as normal snipes if the operation is not too demanding.

3. Extras

* [x] Log Files
* [x] Hypixel API
* [ ] Database
* [ ] Front-End

4. Optional

* [ ] Custom Domain
