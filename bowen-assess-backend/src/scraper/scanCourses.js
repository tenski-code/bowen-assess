export async function scanCourses(browser,page){
    const courses= []
    const base_url = process.env.BOWEN_BASE
    await page.goto(base_url + '/courses2.php')
    await page.waitForSelector('h6.m-0.font-weight-bold.text-primary', { timeout: 60000 })

    const courseCount = await page.$$eval('tbody tr',courses => courses.length)
    console.log(`Total Courses Found ${courseCount}`)

    for(let i = 0; i < courseCount; i++){
      await page.bringToFront()
       await page.waitForSelector('tbody tr');
      const courseRows = await page.$$('tbody tr')
      const courseRow = courseRows[i]
      if (!courseRow) {
        console.log(`Row ${i + 1} not found, stopping.`);
        break;
      }
      const cells = await courseRow.$$('td')
      const courseCode = await cells[1]?.evaluate(el => el.textContent.trim()); 
      const courseTitle = await cells[2]?.evaluate(el => el.textContent.trim());
      const button = await courseRow.$('form button.btn.btn-secondary.btn-block');
      if (button) {
        console.log(`Checking course ${i+1} of ${courseCount}`)
        await button.click();
        await page.waitForSelector('#pills-assessment-tab')
        const data = await scanCourses()
        courses.push({
        courseCode,
        courseTitle,
        ...data
      })
      await page.goBack()
    }
  }
      

  async function scanCourses(){
    const mainPage = await browser.newPage()
    await mainPage.setRequestInterception(true);
    mainPage.on('request', (req) => {
        const type = req.resourceType();
        if (['image', 'font', 'media'].includes(type)) {
            req.abort();
        } else {
            req.continue();
        }
    });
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

        if (currentRow[1]) {
            // Extract the text from the second <td> (index 1)
            const lecturer = await currentRow[1].evaluate(el => el.textContent.trim());
            lecturers.push(lecturer);
        }
    }
      await mainPage.close()
        return{
        lecturers,
        assessibleFields
      }
  }

  return courses
    
}