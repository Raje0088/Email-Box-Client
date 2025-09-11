const nodemailer = require("nodemailer")
const { emailModel } = require("../model/EmailModel")

const sendEmail = async (req, res) => {
    try {
        const { emailBy,emailTo, subject, text } = req.body;
        if(!emailBy) return res.status(404).json({message:"Sender Email not found"})
       const result = await emailModel.create({ 
            emailBy_db: emailBy,
            subject_db: subject,
            emailTo_db: emailTo,
            text_db: text,
        })
        res.status(200).json({ message: "Email send Successfully", result })

    } catch (err) {
        console.log("internal error", err)
        res.status(500).json({ message: "internal error", err: err.message })
    }
}

// const sendEmail = async (req, res) => {
//     try {
//         const { emailTo, subject, text } = req.body;
//         const transporter = nodemailer.createTransport({
//             service: 'gmail',
//             auth: {
//                 user: 'rajchincholkar22@gmail.com',
//                 pass: 'syzf oklo woui qqaz',
//             }
//         })

//         const mailOptions = {
//             from: 'rajchincholkar22@gmail.com',
//             to: emailTo,
//             subject: subject,
//             html: text,
//         }

//         transporter.sendMail(mailOptions, function (err, data) {
//             if (err) {
//                 console.log(err)
//                 res.status(200).json({ message: "Error while sending Email ", err })
//             } else {
//                 console.log("Email sent: ", data.response)
//                 res.status(200).json({ message: "Email sent", result: data.response })
//             }
//         })

//         await emailModel.create({
//             subject_db: subject,
//             emailTo_db: emailTo,
//             text_db: text,
//         })
//     } catch (err) {
//         console.log("internal error", err)
//         res.status(500).json({ message: "internal error", err: err.message })
//     }
// }

const getEmail = async (req, res) => {
    try {
        const result = await emailModel.find();
        const totalUnread = await emailModel.countDocuments({markAsRead_db: false});
        const totalBoomark = await emailModel.countDocuments({important_db: true});
        res.status(200).json({ message: "Email Details", result,totalUnread ,totalBoomark })
    } catch (err) {
        console.log("internal error", err)
        res.status(500).json({ message: "internal error", err: err.message })
    }
}
const getSendEmail = async (req, res) => {
    try {
        const emailBy = req.params.id;
        const result = await emailModel.find({emailBy_db:emailBy});
        res.status(200).json({ message: "Email Details", result})
    } catch (err) {
        console.log("internal error", err)
        res.status(500).json({ message: "internal error", err: err.message })
    }
}
const createBookmark = async (req, res) => {
    try {
        const id = req.params.id;
        const existing = await emailModel.findByIdAndUpdate({ _id: id })
        console.log("existing", existing.important_db)
        const result = await emailModel.findByIdAndUpdate({ _id: id },
            {
                $set: {
                    important_db: !existing.important_db,
                }
            },
            { new: true }
        )
        res.status(200).json({ message: "Bookmark done", result })
    } catch (err) {
        console.log("internal error", err)
        res.status(500).json({ message: "internal error", err: err.message })
    }
}
const createMarkasRead = async (req, res) => {
    try {
        const id = req.params.id;
        const result = await emailModel.findByIdAndUpdate({ _id: id },
            {
                $set: {
                    markAsRead_db: true,
                }
            },
            { new: true }
        )
        res.status(200).json({ message: "Mark as Read done", result })
    } catch (err) {
        console.log("internal error", err)
        res.status(500).json({ message: "internal error", err: err.message })
    }
}
const deleteEmail = async (req, res) => {
    try {
        const id = req.params.id;
        const result = await emailModel.findByIdAndDelete({ _id: id })
        res.status(200).json({ message: "Email deleted successfully", result })
    } catch (err) {
        console.log("internal error", err)
        res.status(500).json({ message: "internal error", err: err.message })
    }
}
module.exports = { sendEmail, getEmail, createBookmark , createMarkasRead,deleteEmail,getSendEmail} 