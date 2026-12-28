import * as cheerio from 'cheerio'

export async function getCourses(page) {

    await page.waitForSelector('a.h5.font-weight-bold.text-secondary.text-uppercase.mb-0')
    await page.$eval('a[href="./coursereg2.php"]',e => e.click())
    await page.waitForSelector('h1.h3.mb-0.text-gray-800', { timeout: 60000 })
    let html = await page.evaluate(() => document.body.innerHTML)
    const $ = cheerio.load(html)
  const textArray = [];

$('tbody tr').each((i, row) => {
  const tds = $(row).find('td');
  const code = tds.eq(1).text()
  const title = tds.eq(2).text()
  const units = tds.eq(3).text()
  const course = {
    code,
    title,
    units
  }
  textArray.push(course)
});
//console.log(textArray);
return textArray
}


