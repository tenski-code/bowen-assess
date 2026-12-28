import puppeteer, { Browser } from "puppeteer";
import * as cheerio from 'cheerio'

const bowen_url = 'https://bowenstudent.bowen.edu.ng/'
const base_url = 'https://bowenstudent.bowen.edu.ng/v2'


 const browser = await puppeteer.launch({
        executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', 
        headless:true
    })
export async function loadPage(matricNo,password){
   
    const page = await browser.newPage()
    await page.goto(bowen_url)
    await page.locator('#username').fill(matricNo) //bu25nsc1140 
    await page.locator('#password').fill(password)
    await page.select('select[name=campus]','iwo')
    page.locator('#login-btn').click()
    await page.waitForSelector('.mr-2.d-none.d-lg-inline.text-gray-600.small', { timeout: 60000 })
    return page
}

async function getUrl(page) {
    const url = await page.url()
    console.log(url)
    let html = await page.evaluate(() => document.body.innerHTML)
    const $ = cheerio.load(html)
    $(".mr-2.d-none.d-lg-inline.text-gray-600.small").each(function(){
        let name = $(this).text()
        console.log(name)
    })

    $("span.nav-link").each(function(){
        let level = $(this).text()
        console.log(level)
    })

}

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


