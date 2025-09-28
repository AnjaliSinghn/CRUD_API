const express = require('express');
const router = express.Router();
const empController = require('../controllers/empController');

router.post('/', empController.create);
router.get('/', empController.getAll);  
router.get('/with-dept', empController.getAllWithDept);
router.get('/group-dept', empController.getEmpCount);
router.get('/group-avg-age', empController.getAvgAge);
router.get('/:id', empController.getEmpId);
router.put('/:id', empController.putEmp);
router.patch('/:id', empController.patchEmp);
router.delete('/:id', empController.deleteEmp);

module.exports = router;
