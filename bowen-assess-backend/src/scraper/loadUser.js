export async function initializeUser(browser,cheerio,matricNo,password){
    const bowen_url = process.env.BOWEN_URL
    let name
    let level
    const page = await browser.newPage()
    await page.setRequestInterception(true);
    page.on('request', (req) => {
        const type = req.resourceType();
        if (['image', 'font', 'media'].includes(type)) {
            req.abort();
        } else {
            req.continue();
        }
    });
    await page.goto(bowen_url)
    await page.locator('#username').fill(matricNo) //bu25nsc1140 
    await page.locator('#password').fill(password)
    await page.select('select[name=campus]','iwo')
    await page.locator('#login-btn').click()
    await page.waitForSelector('.mr-2.d-none.d-lg-inline.text-gray-600.small', { timeout: 60000 })
    try {
        let html = await page.evaluate(() => document.body.innerHTML)
        const $ = cheerio.load(html)
        $(".mr-2.d-none.d-lg-inline.text-gray-600.small").each(function(){
            name = $(this).text()
            //console.log(name)
        })

        $("span.nav-link").each(function(){
            level = $(this).text()
            //console.log(level)
        })
        
        return {
            name,
            level
        }
    } catch (error) {
        console.log('couldnt get user info')
    }
    
}