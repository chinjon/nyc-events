# NYC Parades

Using the [NYC Permitted Events data set](https://data.cityofnewyork.us/City-Government/NYC-Permitted-Event-Information/tvpp-9vvx), page should display what events currently have a permit set up.

![](./readme-screenshot.png)

***

## Motivation

I'm an avid street/documentary photographer that is usually roaming around the city in my free time with a camera. I'm not an event photographer, but the amount of events and parades that goes on in the city affords me opportunities to document energy and scenes I normally wouldn't get. 

Also to qualify in renewing my NYC press card, I need to have 6 events documented, so theres some practical motivation. For more information on the [NYC Press Card visit the NYC's website](https://www.nyc.gov/site/mome/press-card/press-card.page), while it is not the most novel press credential, I believe that this gesture is important in the year 2025 and beyond that NYC and The State of New York maintain the importance of the Free Press.

The [NYC Events](https://www.nyc.gov/events/index.html) page is a bit cumbersome on mobile and requires a lot of clicks to get the information you need, while this is a bare-bones web page just outputting parades with active permits

While I can't put into words the sights one might see at a NYC parade, maybe some people who have documented in video form can (they are also friends, please follow their work):

* [Paulie B: Easter day parade](https://www.youtube.com/watch?v=WT0dYvMoRQI)
* [Jared Winslow: St. Patrick's Day parade](https://www.youtube.com/watch?v=psASezft9Eg)
* [Critical Focus: J'ouvert Parade](https://www.youtube.com/watch?v=ktgy0aCTrx8)


![](https://i.ytimg.com/vi/OKOnmH0qC2k/maxresdefault.jpg)

***

## Improvements

* audit accessibility of page
* add borough filter
* add basic tests for opendata api
* streamline css

## Instructions

This project uses `astro` due to the simplicity and lack of features:

```console
npm install

npm run dev
```

## Smoke tests

After `npm install`, install Chromium once and run the Playwright tests:

```sh
npx playwright install chromium
npm run test:e2e
```

Playwright starts Astro on `http://127.0.0.1:4321` or reuses a local server on that port. Set `PLAYWRIGHT_BASE_URL` to check an existing preview or deployment instead. To use an installed Google Chrome, set `PLAYWRIGHT_CHANNEL=chrome` and skip the Chromium download.

The browser checks the page, the dataset update date and either the event count and cards or the empty state. Astro fetches the data on the server, so two separate tests also request the parade list and dataset metadata directly from NYC Open Data. These are live checks and require network access.