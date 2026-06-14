const {Schema, mongoose}= require("mongoose");

const holdingsSchema = new Schema({
    name: String,
    qty: Number,
    avg: Number,
    price: Number,
    net: String,
    day: String,
     userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', // User Collection का नाम
    required: true
  }
});

module.exports = {holdingsSchema};
