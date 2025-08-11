const enquiryModel = require("../../models/enquiry.models");

let enquiryInsert = (req, res) => {
    let { name, email, phone, message } = req.body;

  let enquiry = new enquiryModel({
    name: name,
    email: email,
    phone: phone,
    message: message,
  });
  enquiry
    .save()
    .then(() => {
      res.send({ status: 1, msg: "Data Saved" });
    })
    .catch((err) => {
      res.send({ status: 0, msg: "Error", err });
    });
}

let enquiryList =  async (req,res) => {
 let enquiry = await enquiryModel.find();
 res.send({status:1, enquiryList: enquiry});
}

let enquiryDelete = async (req,res) => {
  let enqId = req.params.id;
  let enquiry = await enquiryModel.deleteOne({_id: enqId});
  res.send({status:1, msg: "Enquiry Deleted", enquiry});
}

let enquirySingleRow = async (req, res) => {
  let enqId = req.params.id;
  let enquiry = await enquiryModel.findOne({_id: enqId});
  res.send({status:1, enquiryList:enquiry});
}

let enquiryUpdate = async (req, res) => {
  let enqId = req.params.id;
  let { name, email, phone, message } = req.body;

  let updateObj = {
    name,
    email,
    phone,
    message,
  }


  let enquiry = await enquiryModel.updateOne({_id: enqId}, updateObj);
  res.send({status:1, msg: "Enquiry Updated", enquiryList: enquiry} );
}


module.exports = {enquiryInsert , enquiryList , enquiryDelete , enquirySingleRow , enquiryUpdate};