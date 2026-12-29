import puppeteer, { Browser } from "puppeteer";
import * as cheerio from 'cheerio'
import { getCourses } from '../scraper/getCourses.js'
import { initializeUser } from "../scraper/loadUser.js";
import { handleAssessmet } from "../scraper/handleAssessment.js";
import { loadPage } from "../scraper/loadPage.js";
import { courseInfo } from "../scraper/getCourseInfo.js";
import { handleEnv } from "../scraper/handleAssessment.js";
import { setPortalSession,getPortalSession,clearPortalSession } from "../utils/sshubsession.js";
import User from "../models/user.model.js";
import { scanCourses } from "../scraper/scanCourses.js";

export async function loadUser(req,res) {
    let browser
    
    try {
        let{matricNum, password} = req.body

        if(!matricNum || !password){
            return res.status(400).json({message:'Matric Number and password Required'})
        }       

        matricNum = matricNum.trim().toLowerCase()
 
        let student = await User.findById(req.user._id)

        if(student.matricNo && matricNum !== student.matricNo){
            return res.status(400).json({error:'Wrong matric number registered with account'})
        }

        browser = await puppeteer.launch({
            //executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', 
            headless:true,
            args: [
                '--no-sandbox',
                '--disable-setuid-sandbox',
                '--disable-dev-shm-usage', // Crucial for Render/Docker containers
                '--disable-gpu',           // Saves significant RAM
                '--no-zygote',
                '--single-process',              // Prevents extra child processes      // Runs Chrome in a single process to cut memory usage
            ],
        })
     
        const user = await initializeUser(browser,cheerio,matricNum,password)

        let newStudent
        if(!student.matricNo){
            newStudent = await User.findByIdAndUpdate(req.user._id,{$set: {matricNo:matricNum}},{new:true})
        }else{
            newStudent = student
        }

        req.user = newStudent
        //const courses = await getCourses(page)
        // sshubSession.set(req.user._id.toString(),{
        //     password:password,
        //     isLoggedIn:true
        // })
        setPortalSession(req.user._id, password,user)

        const session = getPortalSession(req.user._id);

        if (!session) {
            return res.status(401).json({ 
                message: 'Session expired. Please log in again to continue.' 
            });
        }

        const { isLoggedIn } = session;
        
        const newUser = {...user,isLoggedIn}
        console.log(newUser)
        res.status(200).json({newUser})
    } catch (err) {
        console.log('Couldnt log in',err)
        res.status(400).json({error:'Couldnt log in ',err})
    } finally{
        await browser.close()
    }
}


export async function getUserCourses(req,res) {
    
    let browser
    try {
        const user = await User.findById(req.user._id)
        const matricNum = user.matricNo
        const sessionData = getPortalSession(req.user._id);

        if(!sessionData || !sessionData.password) {
            return res.status(401).json({ 
                message: 'Portal session expired. Please log in again.' 
            });
        }

        const { password } = sessionData;

        browser = await puppeteer.launch({
        //executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', 
        headless:true,
        args: [
                '--no-sandbox',
                '--disable-setuid-sandbox',
                '--disable-dev-shm-usage', // Crucial for Render/Docker containers
                '--disable-gpu',           // Saves significant RAM
                '--no-zygote',             // Prevents extra child processes
                '--single-process',        // Runs Chrome in a single process to cut memory usage
            ],
    })
        const page = await loadPage(browser,matricNum,password)
        const courses = await getCourses(page)
        res.status(200).json({courses})
    } catch (err) {
        console.log('Couldnt Get courses',err)
        res.status(400).send('Couldnt get Courses',err)
    } finally{
        await browser.close()
    }
}

export async function handleUserAssessment(req,res) {
    
    let browser
    try {
        const { radioVal, commentBoxVal} = req.body
        const user = await User.findById(req.user._id)
        const matricNum = user.matricNo

        const sessionData = getPortalSession(req.user._id);

        if(!sessionData || !sessionData.password) {
            return res.status(401).json({ 
                message: 'Portal session expired. Please log in again.' 
            });
        }

        const { password } = sessionData;

        const {courseCode} = req.params
        browser = await puppeteer.launch({
        //executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', 
        headless:true,
        args: [
                '--no-sandbox',
                '--disable-setuid-sandbox',
                '--disable-dev-shm-usage', // Crucial for Render/Docker containers
                '--disable-gpu',           // Saves significant RAM
                '--no-zygote',             // Prevents extra child processes
                '--single-process',        // Runs Chrome in a single process to cut memory usage
            ],
    })
    
        const page = await loadPage(browser,matricNum,password)
        const fields = await handleAssessmet(browser,page,courseCode,radioVal,commentBoxVal)
        if(fields === 0) {
            res.status(200).json({fields:fields,message:'All fields already assessed'})
            return
        }
        res.status(200).json({message:'Authomatic Filling Successful',success:'true'})
    } catch (err) {
        console.log('Couldnt Get courses',err)
        res.status(400).send('Couldnt get Courses')
    } finally{
        await browser.close()
    }
}

export async function getCourseInfo(req,res) {
    
    let browser
    try {
        const user = await User.findById(req.user._id)
        const matricNum = user.matricNo

        const sessionData = getPortalSession(req.user._id);

        if(!sessionData || !sessionData.password) {
            return res.status(401).json({ 
                message: 'Portal session expired. Please log in again.' 
            });
        }

        const { password } = sessionData;

        const {courseCode} = req.params
        browser = await puppeteer.launch({
        //executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', 
        headless:true,
        args: [
                '--no-sandbox',
                '--disable-setuid-sandbox',
                '--disable-dev-shm-usage', // Crucial for Render/Docker containers
                '--disable-gpu',           // Saves significant RAM
                '--no-zygote',             // Prevents extra child processes
                '--single-process',        // Runs Chrome in a single process to cut memory usage
            ],
    })
        const page = await loadPage(browser,matricNum,password)
        const fields = await courseInfo(browser,page,courseCode)
        if(fields.assessibleFields === 0) {
            res.status(200).json({...fields,message:'All fields already assessed',success:'true'})
            return
        }
        res.status(200).json({...fields,success:'true'})
    } catch (err) {
        console.log('Couldnt Get courses')
        res.status(400).send('Couldnt get Courses info')
    }finally{
        await browser.close()
    }
}

export async function getStudent(req,res) {
    try {
        const user = await User.findById(req.user._id)
        
        if(getPortalSession(user._id) === null) return

        const {isLoggedIn,student} = getPortalSession(user._id)

        if(!user || !user.matricNo || !isLoggedIn){
            return res.status(400).json({message:'You need to log in to your portal'})
        }
        res.json({isLoggedIn:true,student})
    } catch (error) {
        console.log('Cannot get current Student', error)
        res.status(500).json({error:'Internal server error'})
    }
}

export async function scanUserCourses(req,res) {
    let browser
    try {
        const user = await User.findById(req.user._id)
        const matricNum = user.matricNo

        const sessionData = getPortalSession(req.user._id);

        if(!sessionData || !sessionData.password) {
            return res.status(401).json({ 
                message: 'Portal session expired. Please log in again.' 
            });
        }
        const { password } = sessionData;
        browser = await puppeteer.launch({
        //executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', 
        headless:true,
        args: [
                '--no-sandbox',
                '--disable-setuid-sandbox',
                '--disable-dev-shm-usage', // Crucial for Render/Docker containers
                '--disable-gpu',           // Saves significant RAM
                '--no-zygote',             // Prevents extra child processes
                '--single-process',        // Runs Chrome in a single process to cut memory usage
            ],
        
    })
        const page = await loadPage(browser,matricNum,password)
        const fields = await scanCourses(browser,page)
        res.status(200).json({fields})
    } catch (err) {
        console.log('Couldnt Get courses',err.message,err)
        res.status(400).send('Couldnt get Courses info',err.message,err)
    }finally{
        await browser.close()
    }
}

export async function LogOutStudent(req,res) {
    try {
        const user = await User.findById(req.user._id)

        if(getPortalSession(user._id) === null) return

        const {isLoggedIn,student} = getPortalSession(user._id)

        if(!user || !user.matricNo || !isLoggedIn || !student){
            return res.status(400).json({message:'You need to log in to your portal'})
        }

        clearPortalSession(user._id)
        res.json({message:'User logged out of SSHUB'})
    } catch (error) {
        console.log('Cannot Log ot User', error)
        res.status(500).json({error:'Internal server error'})
    }
}


