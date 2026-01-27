const { createServer } = require("http");
const {readFileSync, existsSync, writeFileSync, mkdirSync} = require("fs");
const {join} = require("path");
const formidable = require("formidable");

const generatorPage = readFileSync(join(__dirname, "./generator.html"), {encoding: "utf-8"});
const stylesheet = readFileSync(join(__dirname, "./stylesheet.css"), {encoding: "utf-8"});
const dbFile = join(__dirname, "../src/app/portfolio.json");
const db = JSON.parse(
    readFileSync(dbFile, {encoding:"utf-8"})
);

const server = createServer();

server.on("request", async (req, res) => {
    switch(req.url) {
        case "/" || "/index.html":
            res.end(generatorPage);
            break;
        case "/stylesheet.css":
            res.end(stylesheet);
            break;
        case "/submission":
            await submissionHandler(req);
            res.end("Success!");
            break;

        default:
            res.end("Error");
            break;
    }
})

server.listen(3001);

async function submissionHandler(req) {
    // get all submission data
    const form = new formidable.IncomingForm();
    let fields, files;
    try {
        [fields, files] = await form.parse(req);
    } catch(err) {
        console.error(err);
    }
    let slug = generateSlug(fields);
    
    // process images
    if (existsSync(join(__dirname, "../public", slug))) {
        slug += `-${fields.location[0].toLowerCase().replace(/,|&|-|'|"|\?|!|\/|\\/gm, "").replace(/\s/g, "-")}`;
    }

    let imageDir = join(__dirname, "../public", slug)
    mkdirSync(imageDir);
    let imagePaths = [];
    for (let i = 0; i < files.images.length; i++) {
        let ext = files.images[i].originalFilename.split(".").at(-1);
        let newImagePath = join(imageDir, `${slug}_pic${i+1}.${ext}`);
        let imageFile = readFileSync(files.images[i].filepath);
        writeFileSync(newImagePath, imageFile);
        imagePaths.push(newImagePath.replace(join(__dirname, "../public"), ""));
    }

    // create portfolio item object
    let item = {
        slug: slug,
        type: fields.type[0],
        showName: fields.showName[0],
        location: fields.location[0],
        role: fields.role[0],
        dates: {
            start: toDateString(fields.startDate[0]),
            end: toDateString(fields.endDate[0])
        },
        description: fields.description[0],
        extraInformation: fields.extrainfo[0],
        photographer: fields.photographer[0],
        images: imagePaths
    }
    console.log(item);
    db.push(item);

    // order items from most recent to oldest
    for (var i = 0; i < db.length - 1; i++) {
        let timestamp = toComparableDate(db[i].dates.end);
        for (var j = i + 1; j < db.length; j++) {
            let comparisonTimestamp = toComparableDate(db[j].dates.end);
            console.log(i, j, timestamp, comparisonTimestamp, db.map((item) => {
                return toComparableDate(item.dates.end)
            }))
            if (timestamp < comparisonTimestamp) {
                let temp = db[j];
                db[j] = db[i];
                db[i] = temp;
            }
        }
    }
    writeFileSync(dbFile, JSON.stringify(db), {encoding: "utf-8"});
    return item;
}

function toDateString(date) {
    let dateObj = new Date(date);
    return dateObj.toLocaleDateString("en-US", {
        month: "long",
        year: "numeric"
    });
}

function toComparableDate(date) {
    let [month, year] = date.split(" ");
    let monthNum = 0;
    switch (month) {
        case "January":
            monthNum = 1;
            break;
        case "February":
            monthNum = 2;
            break;
        case "March":
            monthNum = 3;
            break;
        case "April":
            monthNum = 4;
            break;
        case "May":
            monthNum = 5;
            break;
        case "June":
            monthNum = 6;
            break;
        case "July":
            monthNum = 7;
            break;
        case "August":
            monthNum = 8;
            break;
        case "September":
            monthNum = 9;
            break;
        case "October":
            monthNum = 10;
            break;
        case "November":
            monthNum = 11;
            break;
        case "December":
            monthNum = 12;
            break;
    }
    
    return parseInt(`${year}${monthNum < 10 ? "0" + monthNum : monthNum}`);
}

function generateSlug(fields) {
    let name = fields.showName[0].toLowerCase().replace(/,|&|-|'|"|\?|!|\/|\\/gm, "").replace(/\s/g, "-");
    let year = fields.endDate[0].split("-")[0];
    return `${name}-${year}`;
}