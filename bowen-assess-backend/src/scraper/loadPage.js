export async function loadPage(browser,matricNo,password){
    const bowen_url = 'https://bowenstudent.bowen.edu.ng/'
    const page = await browser.newPage()
    await page.goto(bowen_url)
    await page.locator('#username').fill(matricNo) //bu25nsc1140 
    await page.locator('#password').fill(password)
    await page.select('select[name=campus]','iwo')
    await page.locator('#login-btn').click()
    await page.waitForSelector('.mr-2.d-none.d-lg-inline.text-gray-600.small', { timeout: 60000 })
    
   return page
}
