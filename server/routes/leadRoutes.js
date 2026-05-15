const express = require("express");

const router = express.Router();

const Lead = require("../models/Lead");


// ADD LEAD
router.post("/add", async (req, res) => {

  try {

    const lead = new Lead(req.body);

    await lead.save();

    res.status(201).json(lead);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});


// GET ALL LEADS
router.get("/", async (req, res) => {

  try {

    const leads = await Lead.find();

    res.json(leads);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});


// UPDATE STATUS
router.put("/:id", async (req, res) => {

  try {

    const updatedLead =
      await Lead.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
      );

    res.json(updatedLead);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});

module.exports = router;
