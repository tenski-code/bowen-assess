import puppeteer from "puppeteer";
import * as cheerio from 'cheerio'

const bowen_url = 'https://bowenstudent.bowen.edu.ng/'
const dashboard_url = 'https://bowenstudent.bowen.edu.ng/v2/dashboard2.php'





async function loadPage(){
    const browser = await puppeteer.launch({
            executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', 
            headless:false
            })
    const page = await browser.newPage()
    await page.goto(bowen_url)
    await page.locator('#username').fill('BU25SEN1063')
    await page.locator('#password').fill('animefan08')
    await page.select('select[name=campus]','iwo')
    page.locator('#login-btn').click()
    await page.waitForSelector('.mr-2.d-none.d-lg-inline.text-gray-600.small', { timeout: 60000 })
    return page
}

async function getUrl(page) {
    //await page.reload()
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

async function getCourses(page) {
    // const frenchProgram = await page.locator('#frenchProgrammeModal').wait({timeout:500})
    // if(frenchProgram){
    //     await page.locator('button.btn.btn-secondary[data-dismiss="modal"]').click()
    // }
    
    await page.locator('a.h5.font-weight-bold.text-secondary.text-uppercase.mb-0').click()
    await page.waitForSelector('h1.h3.mb-0.text-gray-800', { timeout: 60000 })
    let html = await page.evaluate(() => document.body.innerHTML)
    const $ = cheerio.load(html)
    console.log($.html())
}


async function monitor(){
    try {
        let page = await loadPage()
        await page.waitForSelector('#frenchProgrammeModal')
        await page.locator('button.btn.btn-secondary[data-dismiss="modal"]').click()
        await getUrl(page)
        await getCourses(page)
    } catch (error) {
        console.log("Error occured: ",error)
    }
    
    //console.log(html)
}

async function scrape(url) {
    try {
        const response = await fetch(url)
        if(!response.ok) throw new Error("Failed to fetch User Details");
        const data = await response.text()
        const $ = await cheerio.load(data)
        console.log($.html())
    } catch (err) {
        console.log('error: ',err)
    }
}

monitor()