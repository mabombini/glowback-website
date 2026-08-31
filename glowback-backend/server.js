require("dotenv").config();
const puppeteer = require("puppeteer");
const express = require("express")
const cors = require("cors")
const nodemailer = require("nodemailer")

const app = express()
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Server is working!" });
});

app.post("/calculateQuote", async (req, res) => {
    const { name, email, address, dateOfService, pets, kitchenette, timePeriod, bedrooms, bathrooms, livingrooms, furnished, powder, laundry, garage, external, walls, windows, venitianBlinds, verticalBlinds, rollerBlinds, platationShutters, glassLouvres, extras, other, steamCleaning } = req.body

    //Windows
    let finalForm = [
        { task: 'Windows/Tracks/Screens/Glass Louvres/Sills', quantity: (windows+glassLouvres), hours: (windows+glassLouvres)*15/60 },
    ]

    let totalTime = 0

    let totalExtras = 0 

    let totalAreas = bedrooms + livingrooms 
    
    let rate = 57

    //Pets

    let totalPets = 0

    if (pets == "yes")
    {
        finalForm.push({ task: 'Pets', quantity:1, hours: 0.75 })
    }

    //Kitchen

    let kitchenTotal = 0

    if (kitchenette == "yes")
    {
        kitchenTotal = 210 + 90
    }
    else
    {
        kitchenTotal = 210
    }

    finalForm.push({ task: 'Kitchen', quantity:1, hours: kitchenTotal/60 })

    //Bathroom
   
    finalForm.push({ task: 'Bathroom', quantity:bathrooms, hours:bathrooms*90/60})

    //Bedroom

    finalForm.push({task:'Bedroom',quantity:bedrooms, hours:bedrooms*30/60})

    //Tv/Study/Living

    finalForm.push({task: 'TV/StudyDining/Living/family', quantity: livingrooms, hours:livingrooms*25/60})

    //Blinds

    let totalBlinds = venitianBlinds + verticalBlinds + rollerBlinds + platationShutters

    console.log('total:',venitianBlinds)

    finalForm.push({task: 'Blinds', quantity: totalBlinds, hours: (venitianBlinds*10+verticalBlinds*15+rollerBlinds*5+platationShutters*10)/60})

    //Walls
    let totalWalls = 0

    if (walls == "1")
    {
        totalWalls = totalAreas * 15
    }
    if (walls == "2")
    {
        totalWalls = totalAreas * 25
    }
    if (walls == "3")
    {
        totalWalls = totalAreas * 30
    }
    if (walls == "4")
    {
        totalWalls = totalAreas * 35
    }
    if (walls == "5")
    {
        totalWalls = totalAreas * 45
    }

    finalForm.push({task: 'Walls/Doors/Frames/Skirtings/Cobwebs', quantity:walls, hours: totalWalls/60})

    //Powder Room 
    finalForm.push({ task: 'Powder Room/Separate Toilet', quantity: powder, hours: powder*0.25 })


    //Laundry

    if(laundry == "yes")
    {
        finalForm.push({task:'Laundry', quantity: 1, hours: 0.75})
    }
    else
    {
        finalForm.push({task:'Laundry', quantity: 0, hours: 0})
    }

    //External

    finalForm.push({task:'Patios/Carports/Balconies/Entertaining Decks/Etc', quantity: external, hours: external*0.25})

    //Garage
    if(garage == "yes")
    {
        finalForm.push({task:'Garage', quantity: 1, hours: 0.75})
    }
    else
    {
        finalForm.push({task:'Garage', quantity: 0, hours: 0})
    }

    console.log(finalForm)

    //Furnished or Unfurnished 
    if(furnished == "yes")
    {
        let totalFurniture = totalAreas * 20

        finalForm.push({task:'Clean Furniture', quantity: 1, hours: 0.75})
    }
    else
    {
        finalForm.push({task:'Clean Furniture', quantity: 0, hours: 0})
    }


    //Extras 
    let extrasString = "Extras: "
    let extrasTotal = 0
    const extrasForm = []

    extras.map((extra) => {

        if (extra == "Fridge")
        {
            extrasString += "Fridge, "
            extrasForm.push({task: 'Fridge', quantity:1, hours:0.75})
        }
        if (extra == "Pool glass fence")
        {   
            extrasString += "Pool glass fence, "
            extrasForm.push({task: 'Pool Glass Fence', quantity:1, hours:0.5})
        }
        if (extra == "Microwave")    
        {
            extrasString += "Microwave, "
            extrasForm.push({task: 'Microwave', quantity:1, hours:0.25})
        }
        if (extra == "BBQ")
        {
            extrasString += "BBQ, "
            extrasForm.push({task:'BBQ', quantity: 1, hours: 1.5})
        }
        if (extra == "Kitchenware / fully equipped kitchen")
        {
            extrasString += "Kitchenware / fully equipped kitchen, "
            extrasForm.push({task:'Kitchenware / fully equipped kitchen', quantity: 1, hours: 0.5})
        }
    })

    extrasString = extrasString.slice(0, -2);

    if (extrasString == "Extras")
    {
        extraString = "No"
    }

    finalForm.map((time) =>{
        console.log('time inside map:', time.hours)
        totalTime = totalTime + time.hours
    })

    extrasForm.map((extra) =>{
        console.log('time inside map:', extra.hours)
        totalExtras = totalExtras + extra.hours
    })

    totalTime = totalTime + totalExtras

    let totalAud = Math.floor(totalTime * rate)

    let totalGst = totalAud*1.1

    try{
                
        const html = `<!DOCTYPE html>

        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
        <link href="https://fonts.googleapis.com/css2?family=Domine:wght@400..700&display=swap" rel="stylesheet">

        <meta charset="utf-8"/>

        <style type="text/css">


        table, th, td, tr {
        position: relative;
        border-bottom: 1px solid #ddd;
        font-size:14px;
        font-family: 'Oswald', sans-serif;
        }


        h1{
        text-syle: bold;
        font-size:12px;

        }

        h2{
        font-style: italic;
        font-size:12px;
        font-family: 'Oswald', sans-serif;
        }

        h3{
        font-style: italic;
        font-size:16px;
        text-align:right;
        font-family: 'Oswald', sans-serif;
        }

        .logo{
        
        position: relative;
        font-color:#064042;
        font-size: 40px;
        font-family: 'Domine', serif;
        font-weight: 300;
        text-align: left;
        width: 100vw;
        top:32px;
        }

        .header-nome{
        text-align: right;
        font-family: 'Oswald', sans-serif;
        font-size: 16px;
        top:-80px;
        right:32px;
        }


        #email{
        color: blue;
        text-decoration: underline;
        }

        #bond-clean-list{
        position: relative;
        top: 16px;
        font-size: 14px;
        font-family: 'Oswald', sans-serif;
        width:90vw;
        left:5vw;
        }

        #terms{
        font-size: 14px;
        font-family: 'Oswald', sans-serif;
        width:90vw;
        left:5vw;
        }

        </style>


        <div class = "logo">



        <div style="position:relative; left:48px; color:#064042" >
        glow 
        </div>

        <div style="position:relative; left:37px; top:-12px; color:#064042">
        back 
        </div>


        <div class="header-nome" style="position:relative;">
        Glow Back Cleaning Solutions<br>
        <div id = "email"> contact@glowback.au</div>
        0426 750 553<br>
        Marina Bombini<br>
        </div>

        </div>


        <div id = "bond-clean-list">

        <h1>Job Address: ${address}</h1>

        <div style="position:relative;">
        Hello, ${name} <br>
        Thank you for requesting a Bond Clean quote. <br>
        <br>
        Our Bond Clean CAN include*:<br>
        <br>
        &#10003; Windows/Tracks/Screens/Sills (in & out)

        <h2>All accessible windows will be cleaned on the outside.</h2>

        &#10003; Kitchen (cupboards in & out, splashback, stove top, rangehood, oven, dishwasher, 
        light switches, power points, surfaces, sink, floors, utensils when furnished)<br> 

        <h2>All electrical components of oven and range hood will be avoided to prevent damage to 
        appliances.</

        &#10003; Bathroom (cupboards in & out, shower screen, shower tiles and grout, bathroom 
        tiles, mirrors, basin, vanity, exhaust fan, light fitting, light switches, power points, 
        toilet in & out, floors)<br>

        &#10003; Bedroom (light fittings, fans, light switches, aircon if present, cleaning of wardrobes 
        in & out, floors) <br>

        &#10003; TV/Study/Dining/Living/Family rooms (light fittings, fans, light switches, aircon if 
        present, cleaning of cupboards in & out, floors) <br>

        &#10003; Blinds <br>
        <h2>Some types of window coverages may need to be steam cleaned or washed. We will provide 
        only regular cleaning/wiping of blinds to the best of our abilities. </h2>

        &#10003; Walls/Doors/Frames/Skirtings/Cobwebs <br>

        <h2>We will remove cobwebs, wash and scrub the walls, doors, frames and skirtings. Some marks 
        cannot be removed and in some cases painting is necessary. </h2>
        &#10003; Powder Room/Separate Toilet (Basin, vanity, exhaust fan, light fitting, light switches, 
        power points, toilet in & out, floors) <br>

        &#10003; Laundry (Cupboards In & Out, Laundry tub, wipe inside washing machine and dryer if 
        present, exhaust fan, surfaces, floors) <br>

        &#10003; Patios/Carports/Balconies/Entertaining Decks/Etc <br>

        <h2>Sweeping, moping and light cleaning of surfaces. If deeper cleaning is required, please 
        advise.</h2> 
        &#10003; Garage <br>
        <h2>Spot Cleaning of walls, skirtings and vacuum </h2>
        &#10003; Extras - Pool Fence, Fridge, Microwave, Kitchenware/Fully equiped kitchen, BBQ <br>
        <h2>cleaning/wiping of furniture and appliances in/out to the best of our abilities.</h2>

        &#10003; Carpet Steam Cleaning
        <br>

        &#10003; Grout Cleaning (apart from kitchen splash back and shower area which are already 
        included - Please request quote sepparately) <br>


        &#10003; Mattress or Soft Furniture Steam Cleaning (Please request quote sepparately) <br>

        &#10003; Rubbish Removal (to be quoted on site only) <br>
        </div>

        <h2>*Please refer to spreadsheet to check what is included in this quote. The client must refer to the 
        condition of the property when the lease commenced to determine if any items will need to be 
        included afterwards.</h2>

        <br>
        <br>
        <br>
        <br>
        <br>
        <br>
        <br>
	<br>
	<br>
	<br>

        <div class = "logo" style="position:relative; left:-32px">



        <div style="position:relative; left:48px; color:#064042" >
        glow 
        </div>

        <div style="position:relative; left:37px; top:-12px; color:#064042">
        back 
        </div>


        <div class="header-nome" style="position:relative;">
        Glow Back Cleaning Solutions<br>
        <div id = "email" style="position:relative">contact@glowback.au</div>
        0426 750 553<br>
        Marina Bombini<br>
        </div>

        </div>

        <div style="position: relative;">
    Schedule: The job should take around ${totalTime} hours to complete. 
        <br>
        <br>

        </div>


        <table style= "width:100%; text-align:left; width:90vw;">
        <tr>
            <th style="width:50%; height:50px">Task</th>
            <th style="width:25%; height:50px">Quantity</th>
            <th style="width:25%; height:50px">Hours of Work</th>
        </tr>
        <tr style="height:50px">
            <td>Windows/Tracks/Screens/Sills</td>
            <td>${finalForm[0].quantity}</td>
            <td>${finalForm[0].hours}</td>
        </tr>
        <tr style="height:50px">
        <td>Kitchen</td>
            <td>${finalForm[2].quantity}</td>
            <td>${finalForm[2].hours}</td>
        </tr>
        <tr style="height:50px">
        <td>Bathroom</td>
            <td>${finalForm[3].quantity}</td>
            <td>${finalForm[3].hours}</td>
        </tr>
        <tr style="height:50px">
        <td>Bedroom</td>
            <td>${finalForm[4].quantity}</td>
            <td>${finalForm[4].hours}</td>
        </tr>
        <tr style="height:50px">
        <td>TV/Study/Dining/Living/Family rooms </td>
            <td>${finalForm[5].quantity}</td>
            <td>${finalForm[5].hours}</td>
        </tr>
        <tr style="height:50px">
        <td>Blinds</td>
            <td>${totalBlinds}</td>
            <td>${finalForm[6].hours}</td>
        </tr>
        <tr style="height:50px">
        <td>Walls/Doors/Frames/Skirtings/Cobwebs</td>
            <td>${walls}</td>
            <td>${finalForm[7].hours}</td>
        </tr>
        <tr style="height:50px">
        <td>Powder Room/Separate Toilet</td>
            <td>${finalForm[8].quantity}</td>
            <td>${finalForm[8].hours}</td>
        </tr>
        <tr style="height:50px">
        <td>Laundry</td>
            <td>${finalForm[9].quantity}</td>
            <td>${finalForm[9].hours}</td>
        </tr>
        <tr style="height:50px">
        <td>Patios/Carports/Balconies/Entertaining Decks/Etc </td>
            <td>${finalForm[10].quantity}</td>
            <td>${finalForm[10].hours}</td>
        </tr>
        <tr style="height:50px">
        <td>Garage </td>
            <td>${finalForm[11].quantity}</td>
            <td>${finalForm[11].hours}</td>
        </tr>
        <tr style="height:50px">
        <td>Extras</td>
            <td>${extrasString}</td>
            <td>${totalExtras}</td>
        </tr>
        </table>
	<br>
	<br>
        <br>
        <br>
        <br>
        <br>
        <br>
        <br>
        <br>
        <br>
        <br>
        <br>
        <br>
        <br>
        <br>
        <br>
        <br>

        <div class = "logo" style="position:relative; left:-32px">



        <div style="position:relative; left:48px; color:#064042" >
        glow 
        </div>

        <div style="position:relative; left:37px; top:-12px; color:#064042">
        back 
        </div>


        <div class="header-nome" style="position:relative;">
        Glow Back Cleaning Solutions<br>
        <div id = "email" style="position:relative">contact@glowback.au</div>
        0426 750 553<br>
        Marina Bombini<br>
        </div>

        </div>

        <h1>Charges: We charge $57/hour per cleaner + GST</h1><br><br>

        <table style= "width:100%; text-align:left; width:90vw;">
        <tr>
            <th style="width:50%; height:50px">Service</th>
            <th style="width:50%; height:50px">Price (GST Included)</th>
        </tr>

        <tr style="height:50px">
            <td>Bond Clean</td>
            <td>${totalGst} AUD</td>
        </tr>
        </table>

        <br>
        <br>
        <br>
        <br>
        <br>
        <br>
        <br>
        <br>
        <br>
        <br>
        <br>
        <br>
        <br>
        <br>
        <br>
        <br>
        <br>
        <br>
        <br>
        <br>
        <br>
        <br>
        <br>
        <br>
        <br>
        <br>
        <br>
        <br>
        <br>
        <br>
        <br>
        <br>
        <br>
        <br>
        <br>
        <br>
        <br>
        <br>
        <br>
        <br>
        <br>
	<br>
	<br>
        <br>
        <br>

        <div class = "logo" style="position:relative; left:-32px">



        <div style="position:relative; left:48px; color:#064042" >
        glow 
        </div>

        <div style="position:relative; left:37px; top:-12px; color:#064042">
        back 
        </div>


        <div class="header-nome" style="position:relative;">
        Glow Back Cleaning Solutions<br>
        <div id = "email" style="position:relative">contact@glowback.au</div>
        0426 750 553<br>
        Marina Bombini<br>
        </div>

        </div>

        <div style="position:relative">
        <h2 style="text-align:center">Glow Back Cleaning Solutions<br>
        Terms and Conditions for End of Lease Cleaning Services<br>
        Last Updated: 21/08/2024</h2>

        Please carefully read the following terms and conditions before using our cleaning services.<br>
        <br>
        1. Acceptance of Terms:<br>
        By using the services provided by Glow Back Cleaning, you agree to be bound by these terms and conditions. If you do not agree to these terms, please do not use our services.<br>
        <br>
        2. Services:<br>
        Glow Back Cleaning Solutions provides professional end of lease cleaning services. The scope of services will be as agreed upon accepted quote prior. The client must refer to the condition of the property when the lease commenced to determine exactly what items will need cleaning and if the spreadsheet present on the quote covers them all. <br>
        <br>
        3. Booking and Payment:<br>
        Clients can book services through text messages, email, phone, or in person. Payment must be made in full before the due date of the invoice or a 10% late fee will incur.<br>
        <br>
        4. Cancellations and Rescheduling:<br>
        Clients may cancel or reschedule appointments up to 24 hours before the scheduled service time without incurring any fees. Cancellations made less than 24 hours before the scheduled time may be subject to a cancellation fee.<br>
        <br>
        5. Access to Property:<br>
        Clients must provide access to the property at the scheduled service time. If access is not provided, a fee may be charged.<br>
        <br>


        6. Satisfaction Guarantee:<br>
        We strive to provide high-quality services. If your real estate agent is not satisfied with the service, please contact us within 7 days of the service, and we will work as quickly as possible to address their concerns. The client not to enter or use the property after the clean is completed at a risk of voiding guarantee.<br>
        <br>
        7. Quote and charges:<br>
        Glow Back Cleaning Solutions provides a rough quote based on average soiling. The quote can be re-adjusted if the house/unit is dirtier than average. If that's the case, the client will be informed and asked for consent upon arrival. <br>
        <br>
        8. Insurance:<br>
        Glow Back Cleaning Solutions is insured and bonded. Our insurance coverage is limited to our cleaning services and does not extend to any pre-existing damage or loss.<br>
        <br>
        9. Confidentiality:<br>
        We respect the privacy of our clients. Any personal information shared with Glow Back Cleaning Solutions will be kept confidential and used only for the purpose of providing cleaning services.<br>
        <br>
        10. Changes to Terms:<br>
        Glow Back Cleaning Solutions reserves the right to update or modify these terms and conditions at any time. Clients will be notified of any changes, and continued use of our services constitutes acceptance of the updated terms.<br>
        <br>
        11. Photos:<br>
        Pictures taken during the service will be kept confidential and used only for the purpose of providing cleaning services.<br>
        <br>
        12. Parking:<br>
        If possible, please advise us if and where we will be able to park upon arrival. <br>
        <br>
        <div class = "logo" style="position:relative; left:-32px">


        
        <br>

        <div style="position:relative; left:48px; color:#064042" >
        glow 
        </div>

        <div style="position:relative; left:37px; top:-12px; color:#064042">
        back 
        </div>


        <div class="header-nome" style="position:relative;">
        Glow Back Cleaning Solutions<br>
        <div id = "email" style="position:relative">contact@glowback.au</div>
        0426 750 553<br>
        Marina Bombini<br>
        </div>

        </div>

        13. Pets in carpeted areas:<br>
        Inside pets that have access to carpeted areas will result in a huge amount of pet hair in carpets. It will require special attention and, therefore, more time spent than usual. Extra charges may apply if not advised beforehand. <br>
        <br>
        14. Furnished properties: <br>
        Furniture will be cleaned in and out to the best of our abilities. We will only move the smaller/lighter pieces of furniture to clean behind and underneath.<br>
        <br>
        15. Move out during cleaning:<br>
        Please be aware that if you're still moving out when we arrive, extra charges may apply. <br>
        <br>
        16. Water & Electricity:<br>
        Clients must make sure electricity and water are functioning properly on the day of cleaning. An extra charge of $50 AUD may apply if rescheduling or an extra visit is needed to complete the clean. <br>
        <br>
        17. Equipment and Products:<br>
        Glow Back Cleaning Solutions will supply all cleaning equipment and products.<br>
        <br>
        18. Mould:<br>
        Our service does not include any mould effective guaranteed treatment, meaning the mould can come back afterwards depending on its source.  <br>
        <br>
        19. Restoring:<br>
        Our cleaning service does not include any type of restauration work. When it passes the cleaning point, you might need a different professional to restore and/or replace any damage to PAINT, glass, walls, appliances, etc.  <br>
        <br>
        20. Wheelie Bins:<br>
        Glow Back cleaning solutions DOES NOT provide cleaning of wheelie bins. <br>
        <br>
        21. Carpet Cleaning:<br>
        Client must request steam cleaning of carpets and furniture. If not requested prior and present on quote, steam cleaning services of any kind are not included. Smell treatment is not included in a standard steam carpet cleaning and therefore has to be requested. Sometimes the source of the smell is the underlying of the carpets and steam cleaning might not be enough to solve the problem.<br>
        <br>
        23. Pest Control:<br>
        Dead insects may appear after our departure. Please consider having the services of pest control done a few days BEFORE the clean. <br>
        <br>
        24. Rubbish Removal:<br>
        Rubbish removal is charged by the hour + disposal fee (depending on quantity and distance from the closest waste & recycling centre). Clients must advise beforehand if rubbish removal is required, otherwise it won't be removed, just placed in or near the wheelie bins. This service can only be quoted upon arrival on the day of cleaning. 
        If requested, we can leave your bins on the street for collection. Please be aware of the bin collection day at that property address.<br>
        <br>
        25. Governing Law:<br>
        These terms and conditions are governed by the laws of Queensland. Any disputes arising from these terms will be resolved in the courts of Queensland.<br>
        <br>
        Thank you for choosing Glow Back Cleaning Solutions! If you have any questions or concerns, please contact us at marina@glowback.au / 0426 750 553.

        </div>

        </html>`;

        const browser = await puppeteer.launch({
            headless: "new"
            });

            const page = await browser.newPage();

            await page.setContent(html, {
              waitUntil: "networkidle0"
            });

            const pdf = await page.pdf({
            path: "test.pdf",
            format: "A4",
            printBackground: true,
            margin: {
            top: "20mm",
            left: "15mm",
            right: "15mm"
            }
            });

            console.log("PDF created");
        
            await browser.close();



   const transporter = nodemailer.createTransport({
        host: process.env.EMAIL_HOST,
        port: 465,
        secure: true,

        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASSWORD
        },

        tls: {
            rejectUnauthorized: false
        }
        });

    await transporter.sendMail({

        from: 'Marina Bombini - Glow Back Cleaning <quotes@glowback.au>',

        to: email,

        subject: "Glow Back Cleaning - Bond Clean Quote",

        html: `
            <!DOCTYPE html>

            <div style="color:black; text-style:bold;">

            Hi, ${name}!<br>
            Please see attached the quote for bond cleaning you have requested.<br>
            <br>
            Feel free to contact us if you have any questions.<br>
            <br>
            Kind Regards,<br>
            </div>
            <br>
            <div style="color:#064042; text-style:bold;">
            Marina Bombini - Glow Back Cleaning Solutions <br>
            marina@glowback.au<br>
            0426 750 553<br>
            </div>

            </html>
        `,

        attachments: [
            {
                filename: `Bond Cleaning Quote - ${address}.pdf`,
                content: pdf,
                contentType: "application/pdf"
            }
        ]
    });

    }
    catch(err){
        console.log('error:',err)
    }

})

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
