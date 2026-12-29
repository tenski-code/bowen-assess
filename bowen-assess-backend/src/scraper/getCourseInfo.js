export async function courseInfo(browser,page,courseCode){
    const base_url = process.env.BOWEN_BASE
    await page.goto(base_url + '/courses2.php')
    await page.waitForSelector('h6.m-0.font-weight-bold.text-primary', { timeout: 60000 })

   // Find the button inside the row that contains 'the required course'
    await page.evaluate((code) => {
        const rows = document.querySelectorAll('tbody tr');
        for (const row of rows) {
            if (row.textContent.toLowerCase().includes(code.trim().toLowerCase())) {
                const button = row.querySelector('form button.btn.btn-secondary.btn-block');
                if (button) {
                    button.click();
                    break;
                }
            }
        }
    },courseCode);

    await page.waitForSelector('#pills-assessment-tab')
    const mainPage = await browser.newPage()
    await mainPage.setRequestInterception(true);
    // mainPage.on('request', (req) => {
    //     const type = req.resourceType();
    //     if (['image', 'font', 'media'].includes(type)) {
    //         req.abort();
    //     } else {
    //         req.continue();
    //     }
    // });
    await mainPage.goto(base_url + '/assessment.php')
    await mainPage.waitForSelector('tbody tr')

    const assessibleFields = await mainPage.$$eval('tbody tr td form', rows => rows.length);
    const rowCountIndex = await mainPage.$$eval('tbody tr', rows => rows.length);
    console.log(rowCountIndex)
    console.log(`Total questionnaires found: ${assessibleFields}`);

    // if(rowCount === 0){
    //     return rowCount
    // }
    // console.log('All fields already assessed')

// ==========================================
// BLOCK 2: THE MAIN TABLE LOOP
// ==========================================
const lecturers = []
    for (let i = 0; i < rowCountIndex; i++) {
    
        await mainPage.bringToFront();
        const currentRows = await mainPage.$$('tbody tr');
        const currentRow = await currentRows[i].$$('td');

        //const tds = await currentRows[i].$$('td');

        if (currentRow[1]) {
            // Extract the text from the second <td> (index 1)
            const lecturer = await currentRow[1].evaluate(el => el.textContent.trim());
            lecturers.push(lecturer);
        }
    }

    return {
        assessibleFields,
        lecturers
    }
}