# Cloudfield

[Discord](https://discord.gg/skyblocks)
<p align="center">
<br/>
<a href="https://discord.gg/skyblocks">
  <img alt="Skyblock Services Discord Server" width="100px" src="https://i.imgur.com/hn7WY4f.gif" />
</a>
</p>

## Introduction

This is a project that aims to be the best flipping and endpoint utility for Hypixel Skyblock available!

## Information

There is currently 1 free endpoints, 2 paid endpoints, and no applications. Accessing the paid endpoints and applications requires an API key and access which you will receive after purchasing. You can purchase access at my [Ko-Fi](https://ko-fi.com/skyblock) page! Make sure to add your Discord username and / or user ID as the note.

### Pricing

* $5 / 1 Month
* $10 / 2 Months
* $15 / 3 Months | Most Value!
* $30 / 6 Months
* $50 / Lifetime

## Endpoint Information

Base link: `https://Cloudfield.neonrainbow.repl.co`

### Free Endpoints

* `/fsnipes`
  * Displays detected snipes. (3 Snipes / Minute)

### Paid Endpoints

* `/snipes`
  * Displays detected snipes. (30+ Snipes / Minute)

### Endpoint Parameters

Endpoint query parameters that you can use to access the api and mutate the data given to you!

Note: After the first parameter, replace the **?** with a **&**

Recommended to use Chrome extensions like:
* [JSON Formatter](https://chrome.google.com/webstore/detail/json-formatter/bcjindcccaagfpapjjmafapmmgkkhgoa?hl=en)
* [JSON Viewer](https://chrome.google.com/webstore/detail/json-viewer/gbmdgpbipfallnflgajpaliibnhdgobh?hl=en-US)

#### Paid

* `?key`
  * string - API KEY : The API key received by me. If you don't have one, contact me through the [Discord](https://discord.gg/skyblocks)! Required for paid endpoints.

#### Optional

* `?query`
  * NOT RELEASED - OBJECT PROPERTY + VALUE : Example: `{"category": misc}` would only show results where the category property is "misc"
* `?sort`
  * string - OBJECT PROPERTY : The object property that you input will determine how the data will be sorted. At the moment, its always in descending order.
* `?filter`
  * NOT RELEASED - OBJECT PROPERTY
* `?limit`
  * number - NUMERICAL VALUE : The number you input will limit the amount of auctions you will view.

## Application Information

Applications are pay to access. You cannot access the applications if you have not purchased it!

### Desktop

#### Desktop Application

The Cloudfield desktop application. More information will be displayed in the future!

```Status: In Development```

### Minecraft

#### Mod

The Cloudfield Minecraft mod. More information will be displayed in the future!

```Status: In Development```

#### Client

The Cloudfield Minecraft client. More information will be displayed in the future!

```Status: In Development```

### Discord

#### Discord Bot

The Cloudfield Discord bot. More information will be displayed in the future!

```Status: In Development```

#### Discord Webhook

The Cloudfield Discord webhook. More information will be displayed in the future!

```Status: In Development```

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
* [ ] GraphQL

4. Optional

* [ ] Custom Domain

## Front-End : TODO

1. Minecraft

* [ ] Mod
* [ ] Client

2. 3rd Party

* [ ] Desktop App
* [ ] Discord Bot
* [ ] Discord Webhook
