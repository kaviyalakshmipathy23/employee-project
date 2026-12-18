const express = require("express");
const router = express.Router();
const employeeController = require("../controller/employeeController");

router.post("/add", employeeController.addEmployee);

router.get("/get", employeeController.getEmployee);

router.put("/update/:id", employeeController.updateEmployee);

router.delete("/delete/:id", employeeController.deleteEmployee);

module.exports = router;