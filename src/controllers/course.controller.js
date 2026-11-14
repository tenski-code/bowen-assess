import puppeteer, { Browser } from "puppeteer";
import * as cheerio from 'cheerio'
import { getCourses } from '../scraper/getCourses.js'
import { initializeUser } from "../scraper/loadUser.js";
import { handleAssessmet } from "../scraper/handleAssessment.js";
import { loadPage } from "../scraper/loadPage.js";
import { courseInfo } from "../scraper/getCourseInfo.js";
import { handleEnv } from "../scraper/handleAssessment.js";
import User from "../models/user.model.js";

const bowen_url = 'https://bowenstudent.bowen.edu.ng/'
const base_url = 'https://bowenstudent.bowen.edu.ng/v2'


 
//const page = await loadPage()


export async function loadUser(req,res) {

    const browser = await puppeteer.launch({
            executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', 
            headless:true
        })
    try {
        
        let{matricNo, password} = req.body

        if(!matricNo || !password){
            return res.status(400).json({message:'Matric Number and password Required'})
        }       

        matricNo = matricNo.trim().toLowerCase()

        const email = req.user.email

        let student = await User.findOne({email})

        let newStudent
        if(!student.matricNo){
            student = User({matricNo})
            newStudent = student.save()
        }else{
            newStudent = student
        }

        if(student.matricNo && matricNo !== student.matricNo){
            return res.status(400).json({error:'Wrong matric number registered with account'})
        }

        req.user = newStudent
        const user = await initializeUser(browser,cheerio,matricNo,password)
        //const courses = await getCourses(page)
        console.log(user)
        res.status(200).json({user})
    } catch (err) {
        console.log('Couldnt log in')
        res.status(400).send('Couldnt log in ')
    } finally{
        await browser.close()
    }
}


export async function getUserCourses(req,res) {
    const browser = await puppeteer.launch({
        executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', 
        headless:true
    })
    try {
        const { matricNo, password} = req.body
        const page = await loadPage(browser,matricNo,password)
        const courses = await getCourses(page)
        res.status(200).json(courses)
    } catch (err) {
        console.log('Couldnt Get courses')
        res.status(400).send('Couldnt get Courses')
    } finally{
        await browser.close()
    }
}

export async function handleUserAssessment(req,res) {
    const browser = await puppeteer.launch({
        executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', 
        headless:true
    })
    
    try {
        const { matricNo, password} = req.body
        const {courseCode} = req.params
        const page = await loadPage(browser,matricNo,password)
        const fields = await handleAssessmet(browser,page,courseCode)
        if(fields === 0) {
            res.status(200).json({fields:fields,message:'All fields already assessed'})
            return
        }
        res.status(200).json({message:'Authomatic Filling Successful',success:'true'})
    } catch (err) {
        console.log('Couldnt Get courses')
        res.status(400).send('Couldnt get Courses')
    } finally{
        await browser.close()
    }
}

export async function getCourseInfo(req,res) {
    const browser = await puppeteer.launch({
        executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', 
        headless:true
    })
    
    try {
        const { matricNo, password} = req.body
        const {courseCode} = req.params
        const page = await loadPage(browser,matricNo,password)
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
