const {model} = require("mongoose");

const {holdingsSchema}= require("../schemas/HodingsSchama");

const HoldingsModel = new model ("holding", holdingsSchema);

module.exports = {HoldingsModel};