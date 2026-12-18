const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema({

    employeeId: {
        type: String,
        required: true,
        unique: true
    },

    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true
    },

    phone: {
        type: String
    },

    gender: {
        type: String
    },

    profileImg: {
        type: String
    },

    department: {
        type: String
    },

    age: {
        type: Number
    },

    resignation: {
        type: Boolean,
        default: false
    },

    address: {
        type: String
    },

    salary: {
        type: Number
    }

});

module.exports = mongoose.model("Employee", employeeSchema);