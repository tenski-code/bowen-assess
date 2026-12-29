export async function handleAssessmet(browser,page,courseCode,radioVal,commentBoxVal){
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
    mainPage.on('request', (req) => {
        const type = req.resourceType();
        if (['image', 'stylesheet', 'font', 'media'].includes(type)) {
            req.abort();
        } else {
            req.continue();
        }
    });
    // await mainPage.setRequestInterception(true);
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

    const rowCount = await mainPage.$$eval('tbody tr td form', rows => rows.length);
    console.log(`Total questionnaires found: ${rowCount}`);

    // if(rowCount === 0){
    //     return rowCount
    // }
    console.log('All fields already assessed')

// ==========================================
// BLOCK 2: THE MAIN TABLE LOOP
// ==========================================
    for (let i = 0; i < rowCount; i++) {
    
        await mainPage.bringToFront();
        const currentRows = await mainPage.$$('tbody tr td form');
        const currentRow = currentRows[i];

        if (currentRow) {
            const button = await currentRow.$('form button.btn.btn-info');
            
            if (button) {
                console.log(`Processing person #${i + 1} of ${rowCount}...`);

                // ==========================================
                // BLOCK 3: THE NEW TAB CATCHER & CLICK TRICK
                // ==========================================
                const newTabPromise = new Promise(resolve => browser.once('targetcreated', target => resolve(target.page())));

                await mainPage.keyboard.down('Control');
                await button.click();
                await mainPage.keyboard.up('Control');

                const formTab = await newTabPromise;
                
                // ==========================================
                // BLOCK 4: WAITING FOR CAROUSEL TO LOAD
                // ==========================================
                if(!formTab){
                    throw new Error("Couldnt find tab");
                }
                try {
                    console.log(`Caught the ${i + 1} tab`)
                    await formTab.bringToFront();
                    await formTab.waitForSelector('button.btn.btn-outline-info.btn-block', { visible: true, timeout: 10000 });
                    await handleEnv(formTab,radioVal,commentBoxVal)
                } catch (err) {
                    console.log('Failed to completely fill out assessment',err)
                }

            }

        }
    }
    return true

}

export async function handleEnv(page,radioVal,commentBoxVal){
    page.on('dialog', async (dialog) => {
        console.log('Alert detected:', dialog.message());
        await dialog.accept();
    });
    await page.waitForSelector('button.btn.btn-outline-info.btn-block')
    let hasNextPage = true
    const nextBtn = await page.$('button.btn.btn-outline-info.btn-block')
    const commentBox = await page.$('textarea');
    nextBtn.click()

        // Example: Auto-checking the first radio button option for every question

    await page.$$eval(`input[type="radio"][value='${radioVal}']`, radios => {
        radios.forEach(radio => radio.click());
    });
    while(hasNextPage){
        if(commentBox){
            try {
                await commentBox.focus();

                // 2. Force the browser to set the value directly and announce the modification
                await page.evaluate((el) => {
                    // Set the text value directly
                    el.value = `${commentBoxVal}`;
                    
                    // Fire input and change events so React/Vue framework listeners pick up the update
                    el.dispatchEvent(new Event('input', { bubbles: true }));
                    el.dispatchEvent(new Event('change', { bubbles: true }));
                }, commentBox);

                 const finalBtn = await page.$('button[name=submitassessment]');
                if (finalBtn) {
                    try {
                        // Force the browser to click it natively from inside the webpage context
                        await page.evaluate((btn) => {
                            btn.click();
                        }, finalBtn);
                        
                        console.log("Form submission sent!");
                        
                        // Give the network 2 seconds to complete the request transmission before the browser closes
                        await new Promise(r => setTimeout(r, 2000));
                    } catch (clickErr) {
                        // Catch and ignore the protocol error if the tab disappears instantly
                        console.log("Tab closed instantly upon clicking submit.");
                    }
                }

            } catch (error) {
                console.log('Error,with handling final comment and submission',error)
            }
            hasNextPage = false
            break
        }
        const finalBtn = await page.$('button[name=submitassessment]');
        if (finalBtn) {
            try {
                // Force the browser to click it natively from inside the webpage context
                await page.evaluate((btn) => {
                    btn.click();
                }, finalBtn);
                
                console.log("Form submission sent!");
                
                // Give the network 2 seconds to complete the request transmission before the browser closes
                await new Promise(r => setTimeout(r, 2000));
            } catch (clickErr) {
                // Catch and ignore the protocol error if the tab disappears instantly
                console.log("Tab closed instantly upon clicking submit.");
            }
        } else {
            hasNextPage = false;
        }

        const nextBtn = await page.$('button.btn.btn-outline-info.btn-block');
        if (nextBtn) {
            await nextBtn.click();
            await new Promise(r => setTimeout(r, 600)); // Smooth carousel change window
        } else {
            hasNextPage = false;
        }
    }
}